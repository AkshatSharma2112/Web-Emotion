import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Face from "../assets/img1.png"; // update path

import { auth } from "../firebase/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);

  const detectedEmotion = form.email.trim()
    ? { emoji: "😊", text: "Happy", color: "#4ade80", confidence: "92%" }
    : { emoji: "😢", text: "Sad", color: "#60a5fa", confidence: "65%" };


  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async () => {
  if (!form.email || !form.password) {
    alert("Please enter your email and password.");
    return;
  }

  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    // Save login info
    localStorage.setItem(
      "user",
      JSON.stringify(userCredential.user)
    );

    alert("Login Successful!");

navigate("/dashboard");

  } catch (error) {

    switch (error.code) {

      case "auth/user-not-found":
        alert("No account found with this email.");
        break;

      case "auth/wrong-password":
        alert("Incorrect password.");
        break;

      case "auth/invalid-email":
        alert("Invalid email address.");
        break;

      case "auth/invalid-credential":
        alert("Invalid email or password.");
        break;

      default:
        alert(error.message);
    }
  }
};

  return (
    <div style={styles.page}>
      {/* Left panel */}
      <div style={styles.leftPanel}>
        <div style={styles.brandRow}>
          <span style={styles.brainIcon}>🧠</span>
          <div>
            <div style={styles.brandName}>EMOTION AI</div>
            <div style={styles.brandSub}>Human Emotion AI System</div>
          </div>
        </div>

        <div style={styles.faceArea}>
  <div style={styles.faceGlow} />

  {/* Wrapper */}
  <div
    style={{
      position: "relative",
      width: 400,
      height: 260,
      display: "flex",
      alignItems: "center",
    }}
  >
    {/* Face Scanner */}
    <div
      style={{
        position: "relative",
        width: 260,
        height: 260,
        borderRadius: "50%",
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <img
        src={Face}
        alt="Face"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          borderRadius: "50%",
        }}
      />

      {/* Grid */}
      {[...Array(8)].map((_, i) => (
        <div
          key={"h" + i}
          style={{
            position: "absolute",
            top: `${(i + 1) * 11}%`,
            left: 0,
            width: "100%",
            height: 1,
            background: "rgba(59,130,246,0.3)",
          }}
        />
      ))}

      {[...Array(8)].map((_, i) => (
        <div
          key={"v" + i}
          style={{
            position: "absolute",
            left: `${(i + 1) * 11}%`,
            top: 0,
            width: 1,
            height: "100%",
            background: "rgba(59,130,246,0.3)",
          }}
        />
      ))}

      {/* Scanner Glow */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 35,
          background:
            "linear-gradient(to bottom, rgba(74,222,128,.25), transparent)",
          animation: "scanGlow 3s ease-in-out infinite",
        }}
      />

      {/* Scanner */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: 4,
          background:
            "linear-gradient(90deg,transparent,#4ade80,transparent)",
          boxShadow: "0 0 20px #4ade80",
          animation: "scan 3s ease-in-out infinite",
        }}
      />
    </div>

    {/* Emotion Box */}
    <div
      style={{
        marginLeft: 25,
        width: 130,
        padding: 12,
        borderRadius: 14,
        background: "#0a1628",
        border: "1px solid #3b82f6",
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: "#64748b",
          fontSize: 10,
        }}
      >
        Detected Emotion
      </div>

      <div style={{ fontSize: 28 }}>
        {detectedEmotion.emoji}
      </div>

      <div
        style={{
          color: detectedEmotion.color,
          fontWeight: "bold",
          fontSize: 18,
        }}
      >
        {detectedEmotion.text}
      </div>

      <div
        style={{
          color: "#64748b",
          fontSize: 11,
        }}
      >
        Confidence: {detectedEmotion.confidence}
      </div>
    </div>
  </div>
</div>

        {[
          { e: "😊", top: "22%", left: "10%" },
          { e: "😐", top: "18%", right: "8%" },
          { e: "😢", top: "55%", left: "6%" },
          { e: "😠", top: "62%", right: "10%" },
        ].map((em, i) => (
          <div key={i} style={{ ...styles.floatEmoji, top: em.top, left: em.left, right: em.right }}>
            {em.e}
          </div>
        ))}

        <div style={styles.waveRow}>
          {Array.from({ length: 30 }).map((_, i) => (
            <div
              key={i}
              style={{
                ...styles.waveBar,
                height: `${8 + Math.abs(Math.sin(i * 0.4)) * 24}px`,
                animationDelay: `${i * 0.06}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={styles.rightPanel}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Welcome Back</h2>
          <p style={styles.formSub}>Login to your account to continue</p>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email Address</label>
            <div style={styles.inputRow}>
              <span style={styles.inputIcon}>✉️</span>
              <input name="email" value={form.email} onChange={handle}
                placeholder="Enter your email" style={styles.input} type="email" />
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Password</label>
            <div style={styles.inputRow}>
              <span style={styles.inputIcon}>🔒</span>
              <input name="password" value={form.password} onChange={handle}
                placeholder="Enter your password" style={styles.input}
                type={showPass ? "text" : "password"} />
              <span onClick={() => setShowPass(!showPass)} style={styles.eyeIcon}>
                {showPass ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <div style={styles.rememberRow}>
            <label style={styles.checkRow}>
              <input type="checkbox" checked={remember} onChange={() => setRemember(!remember)} style={styles.checkbox} />
              <span style={styles.rememberLabel}>Remember Me</span>
            </label>
            <a href="#" style={styles.forgotLink}>Forgot Password?</a>
          </div>

          <button
  style={styles.btnLogin}
  onClick={handleLogin}
>
  Login
</button>

          <div style={styles.orRow}>
            <div style={styles.orLine} />
            <span style={styles.orText}>or continue with</span>
            <div style={styles.orLine} />
          </div>

          <button style={styles.btnGoogle}>
            <span style={{ fontSize: 18 }}>🇬</span> Login with Google
          </button>

          <div style={styles.switchRow}>
            Don't have an account?{" "}
            <span style={styles.switchLink} onClick={() => navigate("/signup")}>Sign Up</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes waveAnim {
          0%,100%{transform:scaleY(1)} 50%{transform:scaleY(1.8)}
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: { display: "flex", minHeight: "100vh", background: "#050d1a", fontFamily: "'Inter',sans-serif", color: "#e2e8f0" },
  leftPanel: { flex: 1, background: "linear-gradient(160deg,#060e1e 0%,#0a1628 100%)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 30px", position: "relative", overflow: "hidden", borderRight: "1px solid #1e293b" },
  brandRow: { position: "absolute", top: 28, left: 30, display: "flex", alignItems: "center", gap: 10 },
  brainIcon: { fontSize: 28 },
  brandName: { fontWeight: 800, fontSize: 17, letterSpacing: 1 },
  brandSub: { fontSize: 10, color: "#475569", letterSpacing: 0.5 },
  faceArea: { position: "relative", marginTop: 40 },
  faceGlow: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,#3b82f625 0%,transparent 70%)" },
  floatEmoji: { position: "absolute", fontSize: 28, background: "#0f172a", border: "1px solid #1e293b", borderRadius: "50%", width: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center" },
  waveRow: { display: "flex", alignItems: "center", gap: 3, marginTop: 30 },
  waveBar: { width: 3, background: "linear-gradient(to top,#3b82f6,#8b5cf6)", borderRadius: 2, animation: "waveAnim 1s ease-in-out infinite" },
  rightPanel: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 30px" },
  formBox: { background: "white", borderRadius: 20, padding: "44px 40px", width: "100%", maxWidth: 420, boxShadow: "0 20px 60px #00000060" },
  formTitle: { fontSize: 26, fontWeight: 800, color: "#0f172a", marginBottom: 6, textAlign: "center" },
  formSub: { color: "#64748b", fontSize: 14, textAlign: "center", marginBottom: 32 },
  fieldGroup: { marginBottom: 20 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 7 },
  inputRow: { display: "flex", alignItems: "center", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "0 12px", background: "#f8fafc" },
  inputIcon: { fontSize: 16, marginRight: 8, opacity: 0.5 },
  input: { flex: 1, border: "none", background: "transparent", outline: "none", padding: "12px 0", fontSize: 14, color: "#1e293b" },
  eyeIcon: { cursor: "pointer", fontSize: 16, opacity: 0.5, paddingLeft: 6 },
  rememberRow: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  checkRow: { display: "flex", alignItems: "center", gap: 7, cursor: "pointer" },
  checkbox: { accentColor: "#6366f1", width: 16, height: 16 },
  rememberLabel: { fontSize: 13, color: "#374151" },
  forgotLink: { fontSize: 13, color: "#6366f1", textDecoration: "none", fontWeight: 600 },
  btnLogin: { width: "100%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white", border: "none", borderRadius: 10, padding: "13px 0", fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 20 },
  orRow: { display: "flex", alignItems: "center", gap: 10, marginBottom: 16 },
  orLine: { flex: 1, height: 1, background: "#e2e8f0" },
  orText: { fontSize: 12, color: "#94a3b8", whiteSpace: "nowrap" },
  btnGoogle: { width: "100%", background: "white", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "11px 0", fontSize: 14, fontWeight: 600, color: "#374151", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 24 },
  switchRow: { textAlign: "center", fontSize: 14, color: "#64748b" },
  switchLink: { color: "#6366f1", fontWeight: 700, cursor: "pointer" },
};