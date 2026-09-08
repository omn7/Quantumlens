import React, { useState, useEffect } from "react";
import { Key, Plus, Trash2, Copy, Check, ShieldCheck, AlertTriangle, Terminal, X, RefreshCw, LogIn, UserCheck, LogOut, Lock } from "lucide-react";

export default function SettingsTokens() {
  const [user, setUser] = useState(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginName, setLoginName] = useState("");
  const [loginError, setLoginError] = useState(null);

  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tokenName, setTokenName] = useState("");
  const [generatedToken, setGeneratedToken] = useState(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if user is authenticated in session
    const savedUser = localStorage.getItem("qlens_user_session");
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        setUser(parsed);
        fetchTokens(parsed);
      } catch (e) {
        localStorage.removeItem("qlens_user_session");
      }
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      setLoginError("Please enter your email address.");
      return;
    }

    const userData = {
      id: "usr_" + Math.random().toString(36).substring(2, 9),
      email: loginEmail.trim(),
      name: loginName.trim() || loginEmail.split("@")[0] || "QuantumLens User",
      role: "ADMIN",
    };

    localStorage.setItem("qlens_user_session", JSON.stringify(userData));
    setUser(userData);
    setLoginError(null);
    fetchTokens(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("qlens_user_session");
    setUser(null);
    setTokens([]);
  };

  const fetchTokens = async (currentUser = user) => {
    if (!currentUser) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tokens", {
        headers: { "X-User-Email": currentUser.email || "" }
      });
      if (!res.ok) {
        setTokens([]);
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (data && Array.isArray(data.tokens)) {
        setTokens(data.tokens);
      } else {
        setTokens([]);
      }
    } catch (err) {
      console.warn("API tokens query info:", err);
      setTokens([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateToken = async (e) => {
    e.preventDefault();
    if (!tokenName.trim() || !user) return;

    setError(null);
    try {
      const res = await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          name: tokenName.trim(), 
          userId: user.id,
          userEmail: user.email,
          userName: user.name,
          userRole: user.role
        }),
      });

      if (!res.ok) throw new Error("Failed to generate token from server");
      const data = await res.json();
      if (data && data.token) {
        setGeneratedToken(data.token);
        fetchTokens(user);
      } else {
        throw new Error("Invalid token payload returned from server");
      }
    } catch (err) {
      setError(err.message || "Failed to generate token");
    }
  };

  const handleRevokeToken = async (id) => {
    if (!confirm("Are you sure you want to revoke this Personal Access Token? CLI commands using this token will fail.")) return;

    try {
      const res = await fetch(`/api/tokens/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to revoke token");
      setTokens(tokens.filter((t) => t.id !== id));
    } catch (err) {
      alert(err.message || "Error revoking token");
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTokenName("");
    setGeneratedToken(null);
    setCopied(false);
  };

  return (
    <main style={{ padding: "4rem 0 6rem", marginTop: "80px", minHeight: "calc(100vh - 80px)" }}>
      <div className="container" style={{ maxWidth: 950 }}>
        {/* Header Section */}
        <div className="section-header" style={{ textAlign: "left", marginBottom: "2.5rem" }}>
          <div className="technical-stamp" style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
            <ShieldCheck size={13} style={{ color: "var(--color-primary)" }} />
            DEVSECOPS SECURITY CREDENTIALS
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginTop: "0.5rem" }}>
            <div>
              <h2 className="section-title" style={{ textAlign: "left", fontSize: "1.8rem", margin: 0 }}>
                Personal Access Tokens (PAT)
              </h2>
              <p className="section-subtitle" style={{ textAlign: "left", margin: "0.4rem 0 0 0", maxWidth: "100%", fontSize: "0.9rem" }}>
                Generate fine-grained access tokens to pair the{" "}
                <code style={{ background: "var(--bg-card)", color: "var(--color-primary)", padding: "0.15rem 0.4rem", borderRadius: "4px", fontSize: "0.8rem", fontFamily: "var(--font-mono)" }}>
                  qlens
                </code>{" "}
                CLI with your QuantumLens dashboard.
              </p>
            </div>

            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.4rem 0.85rem", backgroundColor: "var(--bg-card)", border: "1px solid var(--border-light)", borderRadius: "6px", fontSize: "0.82rem" }}>
                  <UserCheck size={14} style={{ color: "var(--color-primary)" }} />
                  <span style={{ fontWeight: 600, color: "var(--text-primary)" }}>{user.name}</span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>({user.email})</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-secondary btn-sm"
                  style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.45rem 0.75rem", fontSize: "0.8rem" }}
                  title="Sign Out"
                >
                  <LogOut size={13} />
                  Sign Out
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* Auth Guard: If not logged in, prompt user to Sign In first */}
        {!user ? (
          <div className="glass-card" style={{ maxWidth: "500px", margin: "2rem auto", padding: "2.5rem 2rem", textAlign: "center" }}>
            <div style={{ width: "52px", height: "52px", borderRadius: "50%", backgroundColor: "rgba(37, 99, 235, 0.12)", border: "1px solid var(--border-active)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.25rem auto", color: "var(--color-primary)" }}>
              <Lock size={24} />
            </div>
            <h3 style={{ fontSize: "1.4rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>
              Authentication Required
            </h3>
            <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "1.75rem" }}>
              Please sign in to your QuantumLens dashboard account first to manage and generate Personal Access Tokens.
            </p>

            {loginError && (
              <div style={{ padding: "0.75rem", marginBottom: "1.25rem", backgroundColor: "rgba(244, 63, 94, 0.1)", border: "1px solid rgba(244, 63, 94, 0.3)", borderRadius: "6px", color: "#fecdd3", fontSize: "0.82rem" }}>
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                  Account Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@quantum.lens"
                  required
                  style={{
                    width: "100%",
                    backgroundColor: "var(--bg-inner)",
                    border: "1px solid var(--border-light)",
                    borderRadius: "6px",
                    padding: "0.65rem 0.85rem",
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    outline: "none",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.4rem" }}>
                  Full Name (Optional)
                </label>
                <input
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="Jayesh Mahajan"
                  style={{
                    width: "100%",
                    backgroundColor: "var(--bg-inner)",
                    border: "1px solid var(--border-light)",
                    borderRadius: "6px",
                    padding: "0.65rem 0.85rem",
                    fontSize: "0.9rem",
                    color: "var(--text-primary)",
                    outline: "none",
                  }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", padding: "0.75rem", marginTop: "0.5rem", cursor: "pointer", fontWeight: 600 }}
              >
                <LogIn size={16} />
                Sign In to Dashboard
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Info Banner */}
            <div className="glass-card" style={{ padding: "1.25rem 1.5rem", marginBottom: "2rem", display: "flex", alignItems: "flex-start", gap: "1rem" }}>
              <Terminal size={22} style={{ color: "var(--color-primary)", flexShrink: 0, marginTop: "2px" }} />
              <div style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>
                <strong style={{ color: "var(--text-primary)", display: "block", marginBottom: "0.2rem" }}>How CLI Authentication Works:</strong>
                Run{" "}
                <code style={{ color: "var(--color-primary)", fontFamily: "var(--font-mono)", backgroundColor: "var(--bg-dark)", padding: "0.2rem 0.5rem", border: "1px solid var(--border-light)", borderRadius: "4px" }}>
                  qlens auth login --token &lt;your_token&gt;
                </code>{" "}
                in your terminal. Tokens are hashed using SHA-256 before database storage. Raw secrets are never saved on the server.
              </div>
            </div>

            {error && (
              <div className="glass-card" style={{ padding: "1rem 1.25rem", marginBottom: "1.5rem", borderColor: "rgba(225, 29, 72, 0.4)", backgroundColor: "rgba(225, 29, 72, 0.08)", color: "#fecdd3", display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "0.88rem" }}>
                <AlertTriangle size={18} style={{ color: "#f43f5e", flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            {/* Tokens List Container */}
            <div className="glass-card" style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ padding: "1rem 1.5rem", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "var(--bg-card-hover)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.95rem", fontWeight: 600, color: "var(--text-primary)" }}>
                  <Key size={16} style={{ color: "var(--color-primary)" }} />
                  Active Tokens ({tokens.length})
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn btn-primary btn-sm"
                    style={{ padding: "0.35rem 0.75rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem" }}
                  >
                    <Plus size={14} />
                    New Token
                  </button>
                  <button
                    onClick={() => fetchTokens(user)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: "0.35rem 0.75rem", display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem" }}
                  >
                    <RefreshCw size={13} style={{ animation: loading ? "spin 1s linear infinite" : "none" }} />
                    Refresh
                  </button>
                </div>
              </div>

              {loading ? (
                <div style={{ padding: "3rem", textAlign: "center", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                  <RefreshCw size={24} style={{ animation: "spin 1s linear infinite", marginBottom: "0.75rem", color: "var(--color-primary)" }} />
                  <div>Loading Personal Access Tokens...</div>
                </div>
              ) : tokens.length === 0 ? (
                <div style={{ padding: "3.5rem 1.5rem", textAlign: "center", color: "var(--text-muted)" }}>
                  <Key size={36} style={{ opacity: 0.3, marginBottom: "1rem", color: "var(--text-secondary)" }} />
                  <div style={{ fontSize: "0.95rem", color: "var(--text-secondary)", marginBottom: "0.75rem" }}>
                    No active Personal Access Tokens found.
                  </div>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    style={{ background: "none", border: "none", color: "var(--color-primary)", fontSize: "0.85rem", cursor: "pointer", textDecoration: "underline", fontWeight: 500 }}
                  >
                    Create your first PAT token
                  </button>
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  {tokens.map((token, idx) => (
                    <div
                      key={token.id || idx}
                      style={{
                        padding: "1.25rem 1.5rem",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        borderBottom: idx < tokens.length - 1 ? "1px solid var(--border-light)" : "none",
                        backgroundColor: "transparent",
                        transition: "background 0.2s ease",
                      }}
                    >
                      <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <span style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: "0.95rem" }}>{token.name}</span>
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.75rem",
                              backgroundColor: "var(--bg-inner)",
                              color: "var(--color-primary)",
                              padding: "0.15rem 0.5rem",
                              borderRadius: "4px",
                              border: "1px solid var(--border-light)",
                            }}
                          >
                            {token.tokenPrefix}
                          </span>
                        </div>
                        <div style={{ display: "flex", gap: "1.5rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                          <span>Created: {token.createdAt ? new Date(token.createdAt).toLocaleDateString() : "Recently"}</span>
                          <span>Last Used: {token.lastUsedAt ? new Date(token.lastUsedAt).toLocaleString() : "Never"}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRevokeToken(token.id)}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.4rem",
                          padding: "0.4rem 0.85rem",
                          fontSize: "0.8rem",
                          color: "#f43f5e",
                          backgroundColor: "rgba(244, 63, 94, 0.08)",
                          border: "1px solid rgba(244, 63, 94, 0.25)",
                          borderRadius: "6px",
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <Trash2 size={13} />
                        Revoke
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Generate Token Modal */}
      {isModalOpen && user && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "1rem",
          }}
        >
          <div className="glass-card" style={{ width: "100%", maxWidth: "520px", padding: 0, overflow: "hidden", boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.8)" }}>
            {/* Modal Header */}
            <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "var(--bg-card-hover)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontWeight: "bold", color: "var(--text-primary)", fontSize: "1rem" }}>
                <Key size={18} style={{ color: "var(--color-primary)" }} />
                Generate Personal Access Token
              </div>
              <button onClick={closeModal} style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "1.75rem 1.5rem" }}>
              {!generatedToken ? (
                <form onSubmit={handleCreateToken} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
                      Token Descriptive Name
                    </label>
                    <input
                      type="text"
                      value={tokenName}
                      onChange={(e) => setTokenName(e.target.value)}
                      placeholder="e.g. MacBook Air Local CLI"
                      required
                      style={{
                        width: "100%",
                        backgroundColor: "var(--bg-inner)",
                        border: "1px solid var(--border-light)",
                        borderRadius: "6px",
                        padding: "0.65rem 0.85rem",
                        fontSize: "0.9rem",
                        color: "var(--text-primary)",
                        outline: "none",
                      }}
                    />
                  </div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                    Tokens are bound to account <strong style={{ color: "var(--text-primary)" }}>{user.email}</strong> to authenticate <code style={{ color: "var(--color-primary)", fontFamily: "var(--font-mono)" }}>qlens</code> CLI commands and sync scan reports.
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.75rem", paddingTop: "1rem", borderTop: "1px solid var(--border-light)" }}>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn btn-secondary"
                      style={{ padding: "0.5rem 1rem", fontSize: "0.85rem" }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!tokenName.trim()}
                      className="btn btn-primary"
                      style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem", opacity: tokenName.trim() ? 1 : 0.5 }}
                    >
                      Generate Token
                    </button>
                  </div>
                </form>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ padding: "1rem", backgroundColor: "rgba(217, 119, 6, 0.1)", border: "1px solid rgba(217, 119, 6, 0.3)", borderRadius: "6px", display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                    <AlertTriangle size={18} style={{ color: "#f59e0b", flexShrink: 0, marginTop: "2px" }} />
                    <div style={{ fontSize: "0.82rem", color: "#fde68a", lineHeight: 1.5 }}>
                      <strong style={{ display: "block", marginBottom: "0.2rem" }}>Important Security Notice</strong>
                      This token will <span style={{ textDecoration: "underline", fontWeight: "bold" }}>not be shown again</span>. Please copy and store it securely.
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.5rem" }}>
                      Generated Personal Access Token
                    </label>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                      <input
                        type="text"
                        readOnly
                        value={generatedToken}
                        style={{
                          width: "100%",
                          backgroundColor: "var(--bg-inner)",
                          border: "1px solid var(--border-active)",
                          borderRadius: "6px",
                          padding: "0.6rem 0.85rem",
                          fontSize: "0.8rem",
                          fontFamily: "var(--font-mono)",
                          color: "var(--color-primary)",
                          outline: "none",
                        }}
                      />
                      <button
                        onClick={() => copyToClipboard(generatedToken)}
                        className="btn btn-primary"
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", padding: "0.6rem 1rem", fontSize: "0.8rem", flexShrink: 0 }}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        {copied ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>

                  <div style={{ padding: "0.85rem 1rem", backgroundColor: "var(--bg-inner)", border: "1px solid var(--border-light)", borderRadius: "6px", fontSize: "0.8rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)" }}>
                    <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", marginBottom: "0.3rem" }}>CLI Pairing Command:</div>
                    <div style={{ color: "var(--color-primary)" }}>qlens auth login --token {generatedToken}</div>
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end", paddingTop: "0.5rem" }}>
                    <button onClick={closeModal} className="btn btn-secondary" style={{ padding: "0.5rem 1.25rem", fontSize: "0.85rem" }}>
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
