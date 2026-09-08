"use client";

import React, { useState, useEffect } from "react";
import { Key, Plus, Trash2, Copy, Check, ShieldCheck, AlertTriangle, Terminal, X, RefreshCw, Lock, LogIn, UserCheck, LogOut } from "lucide-react";

interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

interface Token {
  id: string;
  name: string;
  tokenPrefix: string;
  createdAt: string;
  lastUsedAt?: string | null;
}

export default function PersonalAccessTokensPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginName, setLoginName] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tokenName, setTokenName] = useState("");
  const [generatedToken, setGeneratedToken] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail.trim()) {
      setLoginError("Please enter your email address.");
      return;
    }

    const userData: User = {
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

  const fetchTokens = async (currentUser: User | null = user) => {
    if (!currentUser) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/tokens");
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
    } catch (err: any) {
      console.warn("API tokens fetch info:", err);
      setTokens([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tokenName.trim() || !user) return;

    setError(null);
    try {
      const res = await fetch("/api/tokens", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: tokenName.trim(), userId: user.id }),
      });

      if (!res.ok) throw new Error("Failed to generate token");
      const data = await res.json();
      if (data && data.token) {
        setGeneratedToken(data.token);
        fetchTokens(user);
      } else {
        throw new Error("Invalid response payload");
      }
    } catch (err: any) {
      setError(err.message || "Failed to generate token");
    }
  };

  const handleRevokeToken = async (id: string) => {
    if (!confirm("Are you sure you want to revoke this Personal Access Token? CLI commands using this token will fail.")) return;

    try {
      const res = await fetch(`/api/tokens/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to revoke token");
      setTokens(tokens.filter((t) => t.id !== id));
    } catch (err: any) {
      alert(err.message || "Error revoking token");
    }
  };

  const copyToClipboard = (text: string) => {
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
    <div className="min-h-screen bg-black text-white p-6 md:p-10 font-sans">
      <div className="max-w-5xl mx-auto space-y-8 mt-12">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-blue-500 text-xs font-mono tracking-wider uppercase mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span>DevSecOps Security Credentials</span>
            </div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Personal Access Tokens (PAT)</h1>
            <p className="text-sm text-zinc-400 mt-1">
              Generate fine-grained access tokens to pair the <code className="bg-zinc-900 text-blue-400 px-1.5 py-0.5 rounded text-xs font-mono">qlens</code> CLI with your QuantumLens dashboard.
            </p>
          </div>

          {user ? (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs">
                <UserCheck className="w-4 h-4 text-blue-400" />
                <span className="font-semibold text-white">{user.name}</span>
                <span className="text-zinc-500">({user.email})</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 text-xs rounded-lg transition-all"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : null}
        </div>

        {!user ? (
          <div className="max-w-md mx-auto my-12 p-8 bg-zinc-900/60 border border-zinc-800 rounded-2xl text-center shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/30 flex items-center justify-center mx-auto mb-4 text-blue-400">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Authentication Required</h3>
            <p className="text-xs text-zinc-400 leading-relaxed mb-6">
              Please sign in to your QuantumLens dashboard account to manage and generate Personal Access Tokens.
            </p>

            {loginError && (
              <div className="p-3 mb-4 bg-rose-950/40 border border-rose-800/60 text-rose-300 rounded-lg text-xs">
                {loginError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Account Email
                </label>
                <input
                  type="email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@quantum.lens"
                  required
                  className="w-full bg-black border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1.5">
                  Full Name (Optional)
                </label>
                <input
                  type="text"
                  value={loginName}
                  onChange={(e) => setLoginName(e.target.value)}
                  placeholder="Jayesh Mahajan"
                  className="w-full bg-black border border-zinc-800 rounded-lg px-3.5 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center space-x-2 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-lg shadow-lg transition-all pt-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign In to Dashboard</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Info Banner */}
            <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl flex items-start space-x-3 text-xs text-zinc-300">
              <Terminal className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold text-zinc-200">How CLI Authentication Works</p>
                <p className="text-zinc-400 leading-relaxed">
                  Run <code className="text-blue-400 font-mono bg-black px-1.5 py-0.5 rounded border border-zinc-800">qlens auth login --token &lt;your_token&gt;</code> in your terminal. Tokens are hashed using SHA-256 before database storage. Raw secrets are never saved on the server.
                </p>
              </div>
            </div>

            {error && (
              <div className="p-4 bg-rose-950/40 border border-rose-800/60 text-rose-300 rounded-xl text-sm flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Tokens List */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-xl overflow-hidden shadow-2xl">
              <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-900/80">
                <div className="flex items-center space-x-2">
                  <Key className="w-4 h-4 text-blue-400" />
                  <h2 className="text-sm font-semibold text-white">Active Tokens ({tokens.length})</h2>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium rounded-lg"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>New Token</span>
                  </button>
                  <button
                    onClick={() => fetchTokens(user)}
                    className="text-zinc-400 hover:text-zinc-200 p-1.5 rounded-md transition-colors"
                    title="Refresh Token List"
                  >
                    <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-blue-400" : ""}`} />
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="p-12 text-center text-zinc-500 text-sm">
                  <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-blue-500" />
                  Loading Personal Access Tokens...
                </div>
              ) : tokens.length === 0 ? (
                <div className="p-12 text-center text-zinc-500 space-y-3">
                  <Key className="w-10 h-10 mx-auto text-zinc-700 stroke-[1.5]" />
                  <p className="text-sm text-zinc-400">No active Personal Access Tokens found.</p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center space-x-1.5 text-xs text-blue-400 hover:text-blue-300 font-medium underline"
                  >
                    <span>Create your first PAT token</span>
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-zinc-800">
                  {tokens.map((token) => (
                    <div key={token.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-zinc-900/40 transition-colors">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-3">
                          <span className="font-semibold text-white text-sm">{token.name}</span>
                          <span className="px-2 py-0.5 bg-blue-950/60 border border-blue-800/40 text-blue-300 text-xs font-mono rounded">
                            {token.tokenPrefix}
                          </span>
                        </div>
                        <div className="flex items-center space-x-4 text-xs text-zinc-400">
                          <span>Created: {token.createdAt ? new Date(token.createdAt).toLocaleDateString() : "Recently"}</span>
                          <span>Last Used: {token.lastUsedAt ? new Date(token.lastUsedAt).toLocaleString() : "Never"}</span>
                        </div>
                      </div>
                      <div>
                        <button
                          onClick={() => handleRevokeToken(token.id)}
                          className="flex items-center space-x-1.5 px-3 py-1.5 text-xs font-medium text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-950/40 border border-rose-800/40 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Revoke</span>
                        </button>
                      </div>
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
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl space-y-0">
            {/* Modal Header */}
            <div className="p-5 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
              <div className="flex items-center space-x-2">
                <Key className="w-5 h-5 text-blue-400" />
                <h3 className="text-lg font-bold text-white">Generate Personal Access Token</h3>
              </div>
              <button onClick={closeModal} className="text-zinc-400 hover:text-white p-1 rounded-md">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {!generatedToken ? (
                <form onSubmit={handleCreateToken} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                      Token Descriptive Name
                    </label>
                    <input
                      type="text"
                      value={tokenName}
                      onChange={(e) => setTokenName(e.target.value)}
                      placeholder="e.g. MacBook Air Local CLI"
                      required
                      className="w-full bg-black border border-zinc-800 rounded-lg px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>
                  <div className="text-xs text-zinc-400 leading-relaxed">
                    Tokens are bound to user <strong className="text-white">{user.email}</strong> to authenticate <code className="text-blue-400 font-mono">qlens</code> CLI commands and sync scan reports.
                  </div>

                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-zinc-800">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-4 py-2 text-sm text-zinc-400 hover:text-white font-medium"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!tokenName.trim()}
                      className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-lg shadow disabled:opacity-50 transition-all"
                    >
                      Generate Token
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-5">
                  <div className="p-4 bg-amber-950/30 border border-amber-800/60 rounded-lg flex items-start space-x-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div className="text-xs text-amber-200 space-y-1">
                      <p className="font-bold">Important Security Notice</p>
                      <p>
                        This token will <span className="underline font-semibold">not be shown again</span>. Please copy and store it securely.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Generated Personal Access Token
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        readOnly
                        value={generatedToken}
                        className="w-full bg-black border border-blue-500/60 rounded-lg px-3.5 py-2.5 text-xs font-mono text-blue-400 select-all focus:outline-none"
                      />
                      <button
                        onClick={() => copyToClipboard(generatedToken)}
                        className="flex items-center justify-center px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs rounded-lg transition-colors flex-shrink-0"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 mr-1.5" />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4 mr-1.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 bg-black border border-zinc-800 rounded-lg text-xs font-mono text-zinc-400 space-y-1">
                    <p className="text-zinc-500 font-semibold mb-1">CLI Pairing Command:</p>
                    <p className="text-blue-400 select-all">qlens auth login --token {generatedToken}</p>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      onClick={closeModal}
                      className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-white font-medium text-sm rounded-lg transition-colors"
                    >
                      Done
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
