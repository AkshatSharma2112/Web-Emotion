import { auth, db } from "../firebase/firebase";

import { createUserWithEmailAndPassword } from "firebase/auth";

import { doc, setDoc } from "firebase/firestore";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Face1 from "../assets/img2.png";

const ROLES = [
  { id: "student", label: "Student", icon: "🎓" },
  { id: "researcher", label: "Researcher", icon: "🔬" },
  { id: "doctor", label: "Doctor", icon: "🩺" },
  { id: "admin", label: "Admin", icon: "🛡️" },
];

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [role, setRole] = useState("student");
  const [agreed, setAgreed] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSignup = async () => {
  if (!form.name || !form.email || !form.password || !form.confirm) {
    alert("Please fill all fields.");
    return;
  }

  if (form.password !== form.confirm) {
    alert("Passwords do not match.");
    return;
  }

  if (!agreed) {
    alert("Please accept the Terms & Conditions.");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      form.email,
      form.password
    );

    await setDoc(doc(db, "users", userCredential.user.uid), {
      uid: userCredential.user.uid,
      name: form.name,
      email: form.email,
      role: role,
      createdAt: new Date(),
    });

    alert("Account created successfully!");

    navigate("/login");

  } catch (error) {

    switch (error.code) {

      case "auth/email-already-in-use":
        alert("Email already exists.");
        break;

      case "auth/invalid-email":
        alert("Invalid email.");
        break;

      case "auth/weak-password":
        alert("Password must be at least 6 characters.");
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
        <img src={Face1} alt="Face" style={{
      width: "65%",
      height: "65%",
      objectFit: "cover",
      borderRadius: "50%",
    }}/>

        <div style={styles.pillsRow}>
          {[
            { label: "95%", sub: "Accuracy" },
            { label: "6+", sub: "Emotions" },
            { label: "24/7", sub: "Live" },
          ].map((p) => (
            <div key={p.label} style={styles.pill}>
              <div style={styles.pillVal}>{p.label}</div>
              <div style={styles.pillSub}>{p.sub}</div>
            </div>
          ))}
        </div>

        <p style={styles.leftCaption}>Join thousands analyzing emotions with AI</p>
      </div>

      {/* Right panel */}
      <div style={styles.rightPanel}>
        <div style={styles.formBox}>
          <h2 style={styles.formTitle}>Create an Account</h2>
          <p style={styles.formSub}>Join us and start analyzing emotions</p>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Full Name</label>
            <div style={styles.inputRow}>
              <span style={styles.inputIcon}>👤</span>
              <input name="name" value={form.name} onChange={handle}
                placeholder="Enter your full name" style={styles.input} />
            </div>
          </div>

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
                placeholder="Create a password" style={styles.input}
                type={showPass ? "text" : "password"} />
              <span onClick={() => setShowPass(!showPass)} style={styles.eyeIcon}>
                {showPass ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Confirm Password</label>
            <div style={styles.inputRow}>
              <span style={styles.inputIcon}>🔒</span>
              <input name="confirm" value={form.confirm} onChange={handle}
                placeholder="Confirm your password" style={styles.input}
                type={showConfirm ? "text" : "password"} />
              <span onClick={() => setShowConfirm(!showConfirm)} style={styles.eyeIcon}>
                {showConfirm ? "🙈" : "👁️"}
              </span>
            </div>
          </div>

          <div style={styles.fieldGroup}>
            <label style={styles.label}>Select Role</label>
            <div style={styles.rolesGrid}>
              {ROLES.map((r) => (
                <div key={r.id} onClick={() => setRole(r.id)}
                  style={{ ...styles.roleCard, ...(role === r.id ? styles.roleCardActive : {}) }}>
                  <span style={styles.roleIcon}>{r.icon}</span>
                  <span style={styles.roleLabel}>{r.label}</span>
                </div>
              ))}
            </div>
          </div>

          <label style={styles.checkRow}>
            <input type="checkbox" checked={agreed} onChange={() => setAgreed(!agreed)} style={styles.checkbox} />
            <span style={styles.agreeText}>
              I agree to the <a href="#" style={styles.termsLink}>Terms &amp; Conditions</a> and{" "}
              <a href="#" style={styles.termsLink}>Privacy Policy</a>
            </span>
          </label>

          <button
  style={{ ...styles.btnCreate, opacity: agreed ? 1 : 0.5 }}
  onClick={handleSignup}
>
  Create Account
</button>

          <div style={styles.switchRow}>
            Already have an account?{" "}
            <span style={styles.switchLink} onClick={() => navigate("/login")}>Login</span>
          </div>
        </div>
      </div>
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
  illustrationWrapper: { position: "relative", margin: "40px 0 20px" },
  centerGlow: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 260, height: 260, borderRadius: "50%", background: "radial-gradient(circle,#6366f118 0%,transparent 70%)" },
  pillsRow: { display: "flex", gap: 14, marginTop: 10, marginBottom: 24 },
  pill: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: "10px 18px", textAlign: "center" },
  pillVal: { fontSize: 20, fontWeight: 800, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" },
  pillSub: { fontSize: 11, color: "#64748b", marginTop: 2 },
  leftCaption: { color: "#475569", fontSize: 13, textAlign: "center", maxWidth: 260 },
  rightPanel: { flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 30px", overflowY: "auto" },
  formBox: { background: "white", borderRadius: 20, padding: "40px 38px", width: "100%", maxWidth: 430, boxShadow: "0 20px 60px #00000060" },
  formTitle: { fontSize: 24, fontWeight: 800, color: "#0f172a", textAlign: "center", marginBottom: 6 },
  formSub: { color: "#64748b", fontSize: 14, textAlign: "center", marginBottom: 28 },
  fieldGroup: { marginBottom: 18 },
  label: { display: "block", fontSize: 13, fontWeight: 600, color: "#374151", marginBottom: 7 },
  inputRow: { display: "flex", alignItems: "center", border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "0 12px", background: "#f8fafc" },
  inputIcon: { fontSize: 15, marginRight: 8, opacity: 0.45 },
  input: { flex: 1, border: "none", background: "transparent", outline: "none", padding: "11px 0", fontSize: 14, color: "#1e293b" },
  eyeIcon: { cursor: "pointer", fontSize: 15, opacity: 0.5, paddingLeft: 6 },
  rolesGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 },
  roleCard: { border: "1.5px solid #e2e8f0", borderRadius: 10, padding: "12px 6px", textAlign: "center", cursor: "pointer", background: "#f8fafc" },
  roleCardActive: { borderColor: "#6366f1", background: "#eef2ff" },
  roleIcon: { fontSize: 20, display: "block", marginBottom: 4 },
  roleLabel: { fontSize: 11, fontWeight: 600, color: "#374151" },
  checkRow: { display: "flex", alignItems: "flex-start", gap: 8, cursor: "pointer", marginBottom: 22, marginTop: 4 },
  checkbox: { accentColor: "#6366f1", width: 16, height: 16, marginTop: 2, flexShrink: 0 },
  agreeText: { fontSize: 13, color: "#374151", lineHeight: 1.5 },
  termsLink: { color: "#6366f1", fontWeight: 600, textDecoration: "none" },
  btnCreate: { width: "100%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white", border: "none", borderRadius: 10, padding: "13px 0", fontSize: 15, fontWeight: 700, cursor: "pointer", marginBottom: 20, transition: "opacity .2s" },
  switchRow: { textAlign: "center", fontSize: 14, color: "#64748b" },
  switchLink: { color: "#6366f1", fontWeight: 700, cursor: "pointer" },
};