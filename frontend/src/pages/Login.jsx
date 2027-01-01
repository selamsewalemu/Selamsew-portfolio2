import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import api from "../api/axios";
import { Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from "lucide-react";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/api/auth/login", { email, password });
      const token = res.data?.token;
      if (token) {
        localStorage.setItem("portfolio_token", token);
        navigate("/");
      } else {
        setError("Login succeeded but no token was returned.");
      }
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Invalid credentials. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="portfolio-app-root">
      <Navbar />
      <main
        style={{
          paddingTop: "80px",
          minHeight: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 20px 60px",
        }}
      >
        <div style={{ width: "100%", maxWidth: "460px" }}>
          {/* Card */}
          <div
            style={{
              background: "var(--bg-surface)",
              border: "1px solid var(--border-glass)",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "var(--card-shadow)",
            }}
          >
            {/* Gradient header strip */}
            <div
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                padding: "28px 32px 24px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "16px",
                  background: "rgba(255,255,255,0.15)",
                  border: "1px solid rgba(255,255,255,0.3)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 14px",
                }}
              >
                <Lock size={26} color="#fff" />
              </div>
              <h2
                style={{
                  color: "#fff",
                  fontSize: "1.5rem",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  marginBottom: "6px",
                }}
              >
                Administrative Portal
              </h2>
              <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "0.9rem" }}>
                Secure access for portfolio management
              </p>
            </div>

            {/* Form body */}
            <div style={{ padding: "28px 32px 32px" }}>
              {error && (
                <div
                  className="alert-box alert-error animate-fade-in-up"
                  style={{ marginBottom: "18px" }}
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {/* Email field */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label
                    htmlFor="login-email"
                    style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)" }}
                  >
                    Email Address
                  </label>
                  <div style={{ position: "relative" }}>
                    <Mail
                      size={17}
                      style={{
                        position: "absolute",
                        left: "14px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--text-subtle)",
                        pointerEvents: "none",
                      }}
                    />
                    <input
                      id="login-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@example.com"
                      required
                      style={{
                        width: "100%",
                        padding: "11px 14px 11px 42px",
                        borderRadius: "10px",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg-input)",
                        color: "var(--text-main)",
                        fontSize: "0.95rem",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "var(--primary)";
                        e.target.style.boxShadow = "0 0 0 3px var(--primary-glow)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "var(--border-subtle)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                </div>

                {/* Password field */}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <label
                    htmlFor="login-password"
                    style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-muted)" }}
                  >
                    Password
                  </label>
                  <div style={{ position: "relative" }}>
                    <Lock
                      size={17}
                      style={{
                        position: "absolute",
                        left: "14px",
                        top: "50%",
                        transform: "translateY(-50%)",
                        color: "var(--text-subtle)",
                        pointerEvents: "none",
                      }}
                    />
                    <input
                      id="login-password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      style={{
                        width: "100%",
                        padding: "11px 14px 11px 42px",
                        borderRadius: "10px",
                        border: "1px solid var(--border-subtle)",
                        background: "var(--bg-input)",
                        color: "var(--text-main)",
                        fontSize: "0.95rem",
                        outline: "none",
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "var(--primary)";
                        e.target.style.boxShadow = "0 0 0 3px var(--primary-glow)";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "var(--border-subtle)";
                        e.target.style.boxShadow = "none";
                      }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-block"
                  style={{ marginTop: "4px", padding: "12px 20px", fontSize: "1rem" }}
                >
                  {loading ? (
                    <>
                      <span
                        style={{
                          width: "18px",
                          height: "18px",
                          border: "2px solid rgba(255,255,255,0.3)",
                          borderTopColor: "#fff",
                          borderRadius: "50%",
                          animation: "spin 0.7s linear infinite",
                          display: "inline-block",
                        }}
                      />
                      <span>Signing in...</span>
                    </>
                  ) : (
                    <>
                      <span>Sign In</span>
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </form>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginTop: "20px",
                  paddingTop: "18px",
                  borderTop: "1px solid var(--border-subtle)",
                  fontSize: "0.82rem",
                  color: "var(--text-subtle)",
                }}
              >
                <ShieldCheck size={15} style={{ color: "#10b981", flexShrink: 0 }} />
                <span>Protected by JWT role-based encryption</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Login;
