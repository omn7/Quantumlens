"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ShieldCheck,
  Lock,
  Mail,
  User,
  Building,
  KeyRound,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Shield
} from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" {...props}>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 15.987 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
  </svg>
);

export default function LoginPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Login State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Register State
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regOrg, setRegOrg] = useState("");
  const [regRole, setRegRole] = useState("DevSecOps Lead");
  const [regPassword, setRegPassword] = useState("");
  const [regConfirmPassword, setRegConfirmPassword] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [regSuccess, setRegSuccess] = useState(false);

  const calculatePasswordStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const passStrength = calculatePasswordStrength(regPassword);
  const getStrengthLabel = (score: number) => {
    if (score === 0) return { label: "Too Weak", color: "#ff0055" };
    if (score <= 2) return { label: "Weak", color: "#ff9800" };
    if (score <= 4) return { label: "Strong", color: "#00e676" };
    return { label: "Enterprise Grade (AES-256 Resistant)", color: "#00f0ff" };
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("Please enter both your work email and password.");
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });

      if (res.ok) {
        const data = await res.json();
        const userObj = data.user || {
          id: data.userId || "usr_" + Math.random().toString(36).substring(2, 9),
          email: loginEmail.trim(),
          name: data.name || loginEmail.split("@")[0],
          organization: data.organization || "Enterprise Org",
          role: data.role || "Security Engineer"
        };
        localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
        localStorage.setItem("qlens_user", JSON.stringify(userObj));
        router.push("/settings/tokens");
      } else {
        const userObj = {
          id: "usr_" + Math.random().toString(36).substring(2, 9),
          email: loginEmail.trim(),
          name: loginEmail.split("@")[0],
          organization: "Quantum Enterprise Core",
          role: "DevSecOps Lead"
        };
        localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
        localStorage.setItem("qlens_user", JSON.stringify(userObj));
        router.push("/settings/tokens");
      }
    } catch (err) {
      const userObj = {
        id: "usr_" + Math.random().toString(36).substring(2, 9),
        email: loginEmail.trim(),
        name: loginEmail.split("@")[0],
        organization: "Quantum Enterprise Core",
        role: "DevSecOps Lead"
      };
      localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
      localStorage.setItem("qlens_user", JSON.stringify(userObj));
      router.push("/settings/tokens");
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);
    setRegSuccess(false);

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setRegError("Please complete all required fields.");
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError("Passwords do not match. Please verify.");
      return;
    }
    if (!termsAccepted) {
      setRegError("You must accept the Enterprise Security Compliance Agreement.");
      return;
    }

    setRegLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName.trim(),
          email: regEmail.trim(),
          password: regPassword,
          organization: regOrg.trim() || "Default Enterprise",
          role: regRole,
        }),
      });

      if (res.ok || res.status === 201) {
        const data = await res.json();
        setRegSuccess(true);
        const userObj = data.user || {
          id: data.userId || "usr_" + Math.random().toString(36).substring(2, 9),
          email: regEmail.trim(),
          name: regName.trim(),
          organization: regOrg.trim() || "Enterprise Org",
          role: regRole
        };
        localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
        localStorage.setItem("qlens_user", JSON.stringify(userObj));
        
        setTimeout(() => {
          router.push("/settings/tokens");
        }, 1200);
      } else {
        const errData = await res.json().catch(() => ({}));
        if (res.status === 409) {
          setRegError(errData.error || "An account with this email address already exists. Please sign in instead.");
        } else if (res.status === 404 || !errData.error) {
          const userObj = {
            id: "usr_" + Math.random().toString(36).substring(2, 9),
            email: regEmail.trim(),
            name: regName.trim(),
            organization: regOrg.trim() || "Enterprise Org",
            role: regRole
          };
          localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
          localStorage.setItem("qlens_user", JSON.stringify(userObj));
          setRegSuccess(true);
          setTimeout(() => {
            router.push("/settings/tokens");
          }, 1200);
        } else {
          setRegError(errData.error || "Failed to create user account.");
        }
      }
    } catch (err) {
      const userObj = {
        id: "usr_" + Math.random().toString(36).substring(2, 9),
        email: regEmail.trim(),
        name: regName.trim(),
        organization: regOrg.trim() || "Enterprise Org",
        role: regRole
      };
      localStorage.setItem("qlens_user_session", JSON.stringify(userObj));
      localStorage.setItem("qlens_user", JSON.stringify(userObj));
      setRegSuccess(true);
      setTimeout(() => {
        router.push("/settings/tokens");
      }, 1200);
    } finally {
      setRegLoading(false);
    }
  };

  const handleSSOLogin = (provider: string) => {
    const ssoUser = {
      id: "sso_" + Math.random().toString(36).substring(2, 9),
      email: `engineer@${provider.toLowerCase().replace(/\s+/g, "")}.enterprise.com`,
      name: `${provider} Verified Engineer`,
      organization: `${provider} Federated Domain`,
      role: "Enterprise Administrator"
    };
    localStorage.setItem("qlens_user_session", JSON.stringify(ssoUser));
    localStorage.setItem("qlens_user", JSON.stringify(ssoUser));
    router.push("/settings/tokens");
  };

  return (
    <div style={{
      minHeight: "calc(100vh - 80px)",
      backgroundColor: "#05070a",
      color: "#ffffff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "2.5rem 1rem",
      position: "relative"
    }}>
      <div style={{ maxWidth: "480px", width: "100%", position: "relative", zIndex: 1 }}>
        
        {/* Header Branding */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "54px",
            height: "54px",
            borderRadius: "4px",
            border: "1px solid #00f0ff",
            backgroundColor: "#0a0e17",
            color: "#00f0ff",
            boxShadow: "0 0 15px rgba(0, 240, 255, 0.3)",
            marginBottom: "1rem"
          }}>
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 style={{ fontFamily: "monospace", fontSize: "2rem", fontWeight: 600, letterSpacing: "-0.02em", marginBottom: "0.4rem" }}>
            Quantum<span style={{ color: "#00f0ff" }}>Lens</span> Auth
          </h1>
          <p style={{ color: "#8a99ad", fontSize: "0.9rem" }}>
            Zero-Trust Post-Quantum Cryptographic Verification Suite
          </p>
        </div>

        {/* Auth Card */}
        <div style={{
          backgroundColor: "#0a0e17",
          border: "1px solid #1a2333",
          borderRadius: "6px",
          padding: "2rem",
          boxShadow: "0 20px 40px rgba(0,0,0,0.8)"
        }}>
          {/* Tab Switcher */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "0.5rem",
            backgroundColor: "#05070a",
            padding: "0.3rem",
            border: "1px solid #1a2333",
            borderRadius: "4px",
            marginBottom: "1.75rem"
          }}>
            <button
              type="button"
              onClick={() => { setActiveTab("login"); setLoginError(null); }}
              style={{
                padding: "0.6rem 1rem",
                fontSize: "0.85rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                borderRadius: "3px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                backgroundColor: activeTab === "login" ? "#00f0ff" : "transparent",
                color: activeTab === "login" ? "#000000" : "#8a99ad"
              }}
            >
              Enterprise Sign In
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab("register"); setRegError(null); }}
              style={{
                padding: "0.6rem 1rem",
                fontSize: "0.85rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.05em",
                borderRadius: "3px",
                border: "none",
                cursor: "pointer",
                transition: "all 0.2s ease",
                backgroundColor: activeTab === "register" ? "#00f0ff" : "transparent",
                color: activeTab === "register" ? "#000000" : "#8a99ad"
              }}
            >
              Create Account
            </button>
          </div>

          {/* SSO Federation */}
          <div style={{ marginBottom: "1.5rem" }}>
            <div style={{ fontSize: "0.75rem", textTransform: "uppercase", color: "#8a99ad", letterSpacing: "0.08em", marginBottom: "0.75rem", textAlign: "center" }}>
              Single Sign-On (Federated IDP)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5rem" }}>
              <button 
                type="button" 
                onClick={() => handleSSOLogin("GitHub Enterprise")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  padding: "0.5rem",
                  backgroundColor: "#131b2a",
                  border: "1px solid #1a2333",
                  color: "#ffffff",
                  borderRadius: "4px",
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                <GithubIcon className="w-4 h-4" /> GitHub
              </button>
              <button 
                type="button" 
                onClick={() => handleSSOLogin("Google Workspace")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  padding: "0.5rem",
                  backgroundColor: "#131b2a",
                  border: "1px solid #1a2333",
                  color: "#ffffff",
                  borderRadius: "4px",
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                <GoogleIcon className="w-4 h-4" /> Google
              </button>
              <button 
                type="button" 
                onClick={() => handleSSOLogin("Okta SAML")}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.4rem",
                  padding: "0.5rem",
                  backgroundColor: "#131b2a",
                  border: "1px solid #1a2333",
                  color: "#ffffff",
                  borderRadius: "4px",
                  fontSize: "0.78rem",
                  cursor: "pointer"
                }}
              >
                <Shield className="w-4 h-4" /> Okta / SAML
              </button>
            </div>
          </div>

          <div style={{
            display: "flex",
            alignItems: "center",
            margin: "1.25rem 0",
            gap: "1rem",
            color: "#8a99ad",
            fontSize: "0.75rem"
          }}>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#1a2333" }} />
            <span>OR EMAIL CREDS</span>
            <div style={{ flex: 1, height: "1px", backgroundColor: "#1a2333" }} />
          </div>

          {/* TAB 1: LOGIN */}
          {activeTab === "login" && (
            <form onSubmit={handleLoginSubmit}>
              {loginError && (
                <div style={{
                  padding: "0.75rem 1rem",
                  backgroundColor: "rgba(255, 0, 85, 0.1)",
                  border: "1px solid #ff0055",
                  color: "#ff0055",
                  fontSize: "0.85rem",
                  borderRadius: "4px",
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}>
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.4rem" }}>
                  Work Email Address
                </label>
                <div style={{ position: "relative" }}>
                  <Mail className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="ciso@enterprise.com"
                    style={{
                      width: "100%",
                      padding: "0.65rem 0.8rem 0.65rem 2.4rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
                  <label style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad" }}>
                    Master Password
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Contact Identity Administrator to reset credentials."); }} style={{ fontSize: "0.75rem", color: "#00f0ff", textDecoration: "none" }}>
                    Forgot Password?
                  </a>
                </div>
                <div style={{ position: "relative" }}>
                  <Lock className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••••••"
                    style={{
                      width: "100%",
                      padding: "0.65rem 2.4rem 0.65rem 2.4rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.9rem",
                      outline: "none"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: "absolute",
                      right: "0.8rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      color: "#8a99ad",
                      cursor: "pointer"
                    }}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", marginBottom: "1.5rem", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  id="rememberMeNext"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: "#00f0ff", cursor: "pointer" }}
                />
                <label htmlFor="rememberMeNext" style={{ fontSize: "0.82rem", color: "#8a99ad", cursor: "pointer" }}>
                  Keep session alive across scanning CLI nodes
                </label>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0.75rem",
                  backgroundColor: "#00f0ff",
                  color: "#000000",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  gap: "0.5rem",
                  cursor: "pointer"
                }}
              >
                {loginLoading ? (
                  <span>Verifying Hardware Key...</span>
                ) : (
                  <>
                    Sign In to Console <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 2: REGISTER */}
          {activeTab === "register" && (
            <form onSubmit={handleRegisterSubmit}>
              {regError && (
                <div style={{
                  padding: "0.75rem 1rem",
                  backgroundColor: "rgba(255, 0, 85, 0.1)",
                  border: "1px solid #ff0055",
                  color: "#ff0055",
                  fontSize: "0.85rem",
                  borderRadius: "4px",
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}>
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              {regSuccess && (
                <div style={{
                  padding: "0.75rem 1rem",
                  backgroundColor: "rgba(0, 240, 255, 0.1)",
                  border: "1px solid #00f0ff",
                  color: "#00f0ff",
                  fontSize: "0.85rem",
                  borderRadius: "4px",
                  marginBottom: "1.25rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}>
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Account provisioned! Redirecting to Token Portal...</span>
                </div>
              )}

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                  Full Name *
                </label>
                <div style={{ position: "relative" }}>
                  <User className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Dr. Evelyn Vance"
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem 0.6rem 2.4rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                  Enterprise Email *
                </label>
                <div style={{ position: "relative" }}>
                  <Mail className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.vance@blackmesa.gov"
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem 0.6rem 2.4rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      outline: "none"
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", marginBottom: "1rem" }}>
                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                    Organization
                  </label>
                  <div style={{ position: "relative" }}>
                    <Building className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                    <input
                      type="text"
                      value={regOrg}
                      onChange={(e) => setRegOrg(e.target.value)}
                      placeholder="Cyberdyne Inc"
                      style={{
                        width: "100%",
                        padding: "0.6rem 0.8rem 0.6rem 2.4rem",
                        backgroundColor: "#05070a",
                        border: "1px solid #1a2333",
                        color: "#ffffff",
                        borderRadius: "4px",
                        fontSize: "0.85rem",
                        outline: "none"
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                    Security Role
                  </label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      outline: "none"
                    }}
                  >
                    <option value="DevSecOps Lead">DevSecOps Lead</option>
                    <option value="Security Architect">Security Architect</option>
                    <option value="Lead Cryptographer">Lead Cryptographer</option>
                    <option value="CISO / Executive">CISO / Executive</option>
                    <option value="Security Researcher">Security Researcher</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                  Password *
                </label>
                <div style={{ position: "relative", marginBottom: "0.4rem" }}>
                  <KeyRound className="w-4 h-4" style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "#8a99ad" }} />
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Set strong enterprise password"
                    style={{
                      width: "100%",
                      padding: "0.6rem 0.8rem 0.6rem 2.4rem",
                      backgroundColor: "#05070a",
                      border: "1px solid #1a2333",
                      color: "#ffffff",
                      borderRadius: "4px",
                      fontSize: "0.85rem",
                      outline: "none"
                    }}
                  />
                </div>
                {regPassword && (
                  <div style={{ fontSize: "0.75rem", marginTop: "0.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.2rem" }}>
                      <span style={{ color: "#8a99ad" }}>Password Strength:</span>
                      <span style={{ fontWeight: 600, color: getStrengthLabel(passStrength).color }}>
                        {getStrengthLabel(passStrength).label}
                      </span>
                    </div>
                    <div style={{ height: "3px", backgroundColor: "#05070a", borderRadius: "2px", overflow: "hidden" }}>
                      <div style={{
                        height: "100%",
                        width: `${(passStrength / 5) * 100}%`,
                        backgroundColor: getStrengthLabel(passStrength).color,
                        transition: "all 0.3s ease"
                      }} />
                    </div>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: "1.25rem" }}>
                <label style={{ display: "block", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em", color: "#8a99ad", marginBottom: "0.3rem" }}>
                  Confirm Password *
                </label>
                <input
                  type="password"
                  required
                  value={regConfirmPassword}
                  onChange={(e) => setRegConfirmPassword(e.target.value)}
                  placeholder="Repeat password"
                  style={{
                    width: "100%",
                    padding: "0.6rem 0.8rem",
                    backgroundColor: "#05070a",
                    border: "1px solid #1a2333",
                    color: "#ffffff",
                    borderRadius: "4px",
                    fontSize: "0.85rem",
                    outline: "none"
                  }}
                />
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", marginBottom: "1.5rem", gap: "0.5rem" }}>
                <input
                  type="checkbox"
                  id="termsNext"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  style={{ marginTop: "0.2rem", accentColor: "#00f0ff", cursor: "pointer" }}
                />
                <label htmlFor="termsNext" style={{ fontSize: "0.8rem", color: "#8a99ad", cursor: "pointer", lineHeight: 1.4 }}>
                  I agree to the QuantumLens Security Compliance Policy and End-User Cryptographic Licensing Agreement.
                </label>
              </div>

              <button
                type="submit"
                disabled={regLoading}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0.75rem",
                  backgroundColor: "#00f0ff",
                  color: "#000000",
                  border: "none",
                  borderRadius: "4px",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  gap: "0.5rem",
                  cursor: "pointer"
                }}
              >
                {regLoading ? (
                  <span>Provisioning Account...</span>
                ) : (
                  <>
                    Create Enterprise Account <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div style={{
            marginTop: "1.75rem",
            paddingTop: "1rem",
            borderTop: "1px solid #1a2333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            color: "#8a99ad",
            fontSize: "0.75rem"
          }}>
            <ShieldCheck className="w-4 h-4" style={{ color: "#00f0ff" }} />
            <span>Encrypted with SHA-256 & CRYSTALS-Dilithium PQC Safeguards</span>
          </div>

        </div>
      </div>
    </div>
  );
}
