import { auth } from "../firebase/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Face from "../assets/img1.png";
import "../../src/index.css"

const EMOJIS = [
  { emoji: "😊", label: "Happy", color: "#4ade80", top: "12%", left: "62%" },
  { emoji: "😠", label: "Angry", color: "#f87171", top: "8%", left: "75%" },
  { emoji: "😢", label: "Sad", color: "#60a5fa", top: "28%", left: "58%" },
  { emoji: "😨", label: "Fear", color: "#a78bfa", top: "38%", left: "72%" },
  { emoji: "😍", label: "Love", color: "#f472b6", top: "46%", left: "60%" },
];

const FEATURES = [
  {
    icon: "😊",
    title: "Emotion Detection",
    desc: "Detect emotions from text, audio, facial expressions and more.",
  },
  {
    icon: "📊",
    title: "Real-Time Analytics",
    desc: "Get real-time insights and visualize emotional patterns instantly.",
  },
  {
    icon: "🧠",
    title: "AI Prediction",
    desc: "Predict user behavior and emotional trends using AI models.",
  },
  {
    icon: "🔒",
    title: "Secure Data",
    desc: "End-to-end encrypted storage to keep your data safe and private.",
  },
];

const STEPS = [
  { icon: "📄", label: "Input Data", desc: "Upload or provide text, audio or image data." },
  { icon: "🧠", label: "AI Processing", desc: "Our AI model analyzes the data deeply." },
  { icon: "😊", label: "Emotion Classification", desc: "Identify emotions across multiple categories." },
  { icon: "📈", label: "Insights & Reports", desc: "Get actionable insights and detailed reports." },
];

const STATS = [
  { value: "95%", label: "Accuracy" },
  { value: "1M+", label: "Analyses" },
  { value: "6+", label: "Emotion Types" },
  { value: "24/7", label: "Real-time Analysis" },
];

export default function Home() {
  const navigate = useNavigate();
  const [activeEmotion, setActiveEmotion] = useState("Happy");
  const [confidence, setConfidence] = useState(92);

  useEffect(() => {
    const emotions = ["Happy", "Neutral", "Sad", "Angry", "Fear"];
    const confs = [92, 78, 65, 55, 80];
    let i = 0;
    const interval = setInterval(() => {
      i = (i + 1) % emotions.length;
      setActiveEmotion(emotions[i]);
      setConfidence(confs[i]);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    
    <div style={styles.page}>
      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>
          <span style={styles.brainIcon}>🧠</span>
          <div>
            <div style={styles.brandName}>EMOTION AI</div>
            <div style={styles.brandSub}>Human Emotion AI System</div>
          </div>
        </div>
        <div style={styles.navLinks}>
          {["Home", "About", "Features", "How It Works", "Pricing", "Contact"].map((l) => (
            <a key={l} href="#" style={styles.navLink}>{l}</a>
          ))}
        </div>
        <button style={styles.btnPrimary} onClick={() => {
  if (auth.currentUser) {
    navigate("/dashboard");
  } else {
    navigate("/signup");
  }
}}>Get Started</button>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
  <div style={{ ...styles.heroLeft, marginLeft: "200px" }}>
    <div style={styles.badge}>🤖 AI POWERED EMOTION ANALYSIS</div>

    <h1
      style={{
        ...styles.heroTitle,
        fontSize: "60px", // Change this value as needed
      }}
    >
      Human Emotion<br />
      <span style={styles.gradientText}>AI System</span>
    </h1>

    <p
      style={{
        ...styles.heroDesc,
        fontSize: "22px", // Change this value as needed
      }}
    >
      Detect, analyze and understand human emotions through advanced artificial intelligence.
    </p>

    <div style={styles.heroBtns}>
      <button
        style={styles.btnPrimary}
        onClick={() => navigate("/signup")}
      >
        Get Started
      </button>

      <button style={styles.btnOutline}>
        ▶ Watch Demo
      </button>
    </div>
  </div>

  <div
  style={{
    position: "relative",
    width: 400,
    height: 400,
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid rgba(96,165,250,0.5)",
    boxShadow: "0 0 30px rgba(59,130,246,0.4)",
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

  {/* Grid Overlay */}
  {[...Array(8)].map((_, i) => (
    <div
      key={`h-${i}`}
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
      key={`v-${i}`}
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

  {/* Scanning Line */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: 4,
      background:
        "linear-gradient(90deg, transparent, #4ade80, transparent)",
      boxShadow: "0 0 20px #4ade80",
      animation: "scan 3s linear infinite",
      zIndex: 10,
    }}
  />

  {/* Scanning Glow */}
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: 30,
      background:
        "linear-gradient(to bottom, rgba(74,222,128,0.25), transparent)",
      animation: "scanGlow 3s linear infinite",
      zIndex: 9,
      pointerEvents: "none",
    }}
  />

  {/* Emotion Box */}
  <div
    style={{
      position: "absolute",
      top: 60,
      right: 15,
      width: 110,
      padding: 10,
      borderRadius: 12,
      background: "rgba(15,23,42,0.9)",
      border: "1px solid #3b82f6",
      backdropFilter: "blur(10px)",
      textAlign: "center",
      zIndex: 20,
    }}
  >
    <div
      style={{
        color: "#94a3b8",
        fontSize: 9,
        marginBottom: 5,
      }}
    >
      Detected Emotion
    </div>

    <div style={{ fontSize: 22 }}>😊</div>

    <div
      style={{
        color: "#4ade80",
        fontSize: 11,
        fontWeight: "bold",
      }}
    >
      {activeEmotion}
    </div>
  </div>
</div>
</section>

      {/* STATS */}
      <section style={styles.statsRow}>
        {STATS.map((s) => (
          <div key={s.label} style={styles.statItem}>
            <div style={styles.statValue}>{s.value}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </section>

      {/* FEATURES */}
      <section style={styles.section}>
        <div style={styles.sectionTag}>Powerful <span style={styles.gradientText}>Features</span></div>
        <p style={styles.sectionSub}>Everything you need to understand emotions better</p>
        <div style={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <div style={styles.featureTitle}>{f.title}</div>
              <div style={styles.featureDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.section}>
        <div style={styles.sectionTag}>How It <span style={styles.gradientText}>Works</span></div>
        <p style={styles.sectionSub}>Simple process, powerful results</p>
        <div style={styles.stepsRow}>
          {STEPS.map((s, i) => (
            <div key={s.label} style={styles.stepWrapper}>
              <div style={styles.stepCard}>
                <div style={styles.stepIcon}>{s.icon}</div>
                <div style={styles.stepLabel}>{s.label}</div>
                <div style={styles.stepDesc}>{s.desc}</div>
              </div>
              {i < STEPS.length - 1 && <div style={styles.stepArrow}>→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section style={styles.section}>
        <div style={styles.sectionTag}>Dashboard <span style={styles.gradientText}>Preview</span></div>
        <div style={styles.dashboard}>
          <div style={styles.dashSidebar}>
            <div style={styles.dashActive}>📊 Overview</div>
            <div style={styles.dashItem}>📈 Analytics</div>
            <div style={styles.dashItem}>🕐 History</div>
            <div style={styles.dashItem}>📋 Reports</div>
            <div style={styles.dashItem}>⚙️ Settings</div>
          </div>
          <div style={styles.dashContent}>
            <div style={styles.dashCard}>
              <div style={styles.dashCardTitle}>Overall Emotion Score</div>
              <div style={styles.scoreRing}>
                <svg viewBox="0 0 100 100" width="100" height="100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#1e293b" strokeWidth="10" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="url(#scoreGrad)" strokeWidth="10"
                    strokeDasharray="188 251" strokeLinecap="round" transform="rotate(-90 50 50)" />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                  <text x="50" y="46" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">75%</text>
                  <text x="50" y="60" textAnchor="middle" fill="#4ade80" fontSize="8">Positive</text>
                </svg>
              </div>
            </div>
            <div style={styles.dashCard}>
              <div style={styles.dashCardTitle}>Emotion Distribution</div>
              {[
                { label: "Happy", pct: 75, color: "#4ade80" },
                { label: "Neutral", pct: 15, color: "#94a3b8" },
                { label: "Sad", pct: 10, color: "#60a5fa" },
                { label: "Angry", pct: 5, color: "#f87171" },
                { label: "Fear", pct: 3, color: "#a78bfa" },
              ].map((e) => (
                <div key={e.label} style={styles.distRow}>
                  <span style={{ ...styles.distDot, background: e.color }} />
                  <span style={styles.distLabel}>{e.label}</span>
                  <div style={styles.distBar}>
                    <div style={{ ...styles.distFill, width: `${e.pct}%`, background: e.color }} />
                  </div>
                  <span style={styles.distPct}>{e.pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerTop}>
          <div>
            <div style={styles.footerBrand}>🧠 EMOTION AI</div>
            <div style={styles.footerTagline}>Our mission is to bridge human emotions and technology.</div>
          </div>
          {[
            { title: "Quick Links", links: ["Home", "About Us", "Features", "Pricing"] },
            { title: "Resources", links: ["Documentation", "Blog", "Guides", "API"] },
            { title: "Company", links: ["Contact", "Privacy Policy", "Terms of Service"] },
          ].map((col) => (
            <div key={col.title}>
              <div style={styles.footerColTitle}>{col.title}</div>
              {col.links.map((l) => <div key={l} style={styles.footerLink}>{l}</div>)}
            </div>
          ))}
          <div>
            <div style={styles.footerColTitle}>Follow Us</div>
            <div style={styles.socialRow}>
              {["f", "𝕏", "in", "📷"].map((s) => (
                <div key={s} style={styles.socialIcon}>{s}</div>
              ))}
            </div>
          </div>
        </div>
        <div style={styles.footerBottom}>© 2026 Emotion AI. All rights reserved.</div>
      </footer>
    </div>
  );
}

const styles = {
  page: { background: "#050d1a", color: "#e2e8f0", fontFamily: "'Inter', sans-serif", minHeight: "100vh" },
  navbar: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 60px", borderBottom: "1px solid #1e293b", position: "sticky", top: 0, background: "#050d1aee", zIndex: 100, backdropFilter: "blur(10px)" },
  navBrand: { display: "flex", alignItems: "center", gap: 10 },
  brainIcon: { fontSize: 28 },
  brandName: { fontWeight: 800, fontSize: 18, letterSpacing: 1 },
  brandSub: { fontSize: 10, color: "#64748b", letterSpacing: 1 },
  navLinks: { display: "flex", gap: 28 },
  navLink: { color: "#94a3b8", textDecoration: "none", fontSize: 14 },
  btnPrimary: { background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", color: "white", border: "none", borderRadius: 8, padding: "10px 22px", cursor: "pointer", fontWeight: 700, fontSize: 14 },
  btnOutline: { background: "transparent", color: "white", border: "1px solid #334155", borderRadius: 8, padding: "10px 22px", cursor: "pointer", fontWeight: 600, fontSize: 14 },
  hero: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "80px 60px 60px", minHeight: "80vh", position: "relative", overflow: "hidden" },
  heroLeft: { maxWidth: 500, zIndex: 2 },
  badge: { display: "inline-block", background: "#0f172a", border: "1px solid #3b82f6", borderRadius: 20, padding: "5px 14px", fontSize: 11, color: "#60a5fa", marginBottom: 20, letterSpacing: 1 },
  heroTitle: { fontSize: 54, fontWeight: 900, lineHeight: 1.1, marginBottom: 20 },
  gradientText: { background: "linear-gradient(135deg,#3b82f6,#8b5cf6,#ec4899)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" },
  heroDesc: { fontSize: 17, color: "#94a3b8", marginBottom: 36, lineHeight: 1.6 },
  heroBtns: { display: "flex", gap: 14 },
  heroRight: { position: "relative", width: 420, height: 380, flexShrink: 0 },
  faceWrapper: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" },
  faceGlow: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,#3b82f630 0%,transparent 70%)" },
  faceContainer: { position: "relative", zIndex: 2 },
  floatingEmoji: { position: "absolute", background: "#0f172a", border: "1px solid #1e293b", borderRadius: "50%", width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px #3b82f640" },
  statsRow: { display: "flex", justifyContent: "center", gap: 60, padding: "30px 60px", borderTop: "1px solid #1e293b", borderBottom: "1px solid #1e293b" },
  statItem: { textAlign: "center" },
  statValue: { fontSize: 32, fontWeight: 900, background: "linear-gradient(135deg,#3b82f6,#8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" },
  statLabel: { fontSize: 13, color: "#64748b", marginTop: 4 },
  section: { padding: "70px 60px" },
  sectionTag: { textAlign: "center", fontSize: 34, fontWeight: 800, marginBottom: 10 },
  sectionSub: { textAlign: "center", color: "#64748b", fontSize: 15, marginBottom: 48 },
  featureGrid: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 },
  featureCard: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "28px 22px", textAlign: "center", cursor: "pointer" },
  featureIcon: { fontSize: 36, marginBottom: 14 },
  featureTitle: { fontWeight: 700, fontSize: 15, marginBottom: 8 },
  featureDesc: { color: "#64748b", fontSize: 13, lineHeight: 1.6 },
  stepsRow: { display: "flex", alignItems: "flex-start", justifyContent: "center" },
  stepWrapper: { display: "flex", alignItems: "center" },
  stepCard: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 16, padding: "24px 18px", textAlign: "center", width: 160 },
  stepIcon: { fontSize: 34, marginBottom: 10 },
  stepLabel: { fontWeight: 700, fontSize: 14, marginBottom: 6 },
  stepDesc: { color: "#64748b", fontSize: 12, lineHeight: 1.5 },
  stepArrow: { fontSize: 22, color: "#3b82f6", padding: "0 12px", marginTop: -20 },
  dashboard: { display: "flex", gap: 20, background: "#0a1628", border: "1px solid #1e293b", borderRadius: 20, padding: 24, maxWidth: 800, margin: "0 auto" },
  dashSidebar: { display: "flex", flexDirection: "column", gap: 8, minWidth: 130 },
  dashActive: { background: "linear-gradient(135deg,#3b82f620,#8b5cf620)", border: "1px solid #3b82f6", borderRadius: 8, padding: "8px 14px", fontSize: 13, color: "#60a5fa", fontWeight: 600 },
  dashItem: { padding: "8px 14px", fontSize: 13, color: "#64748b", borderRadius: 8, cursor: "pointer" },
  dashContent: { display: "flex", gap: 16, flex: 1 },
  dashCard: { background: "#0f172a", border: "1px solid #1e293b", borderRadius: 14, padding: 20, flex: 1 },
  dashCardTitle: { fontSize: 13, color: "#64748b", marginBottom: 16, fontWeight: 600 },
  scoreRing: { display: "flex", justifyContent: "center" },
  distRow: { display: "flex", alignItems: "center", gap: 8, marginBottom: 10 },
  distDot: { width: 8, height: 8, borderRadius: "50%", flexShrink: 0 },
  distLabel: { fontSize: 12, width: 50, color: "#94a3b8" },
  distBar: { flex: 1, height: 6, background: "#1e293b", borderRadius: 3, overflow: "hidden" },
  distFill: { height: "100%", borderRadius: 3 },
  distPct: { fontSize: 11, color: "#64748b", width: 28, textAlign: "right" },
  footer: { background: "#020810", borderTop: "1px solid #1e293b", padding: "50px 60px 24px" },
  footerTop: { display: "flex", gap: 60, marginBottom: 40 },
  footerBrand: { fontWeight: 800, fontSize: 18, marginBottom: 8 },
  footerTagline: { color: "#475569", fontSize: 13, maxWidth: 200, lineHeight: 1.6 },
  footerColTitle: { fontWeight: 700, fontSize: 14, marginBottom: 14 },
  footerLink: { color: "#475569", fontSize: 13, marginBottom: 8, cursor: "pointer" },
  socialRow: { display: "flex", gap: 10 },
  socialIcon: { width: 34, height: 34, background: "#0f172a", border: "1px solid #1e293b", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, cursor: "pointer" },
  footerBottom: { textAlign: "center", color: "#334155", fontSize: 13, borderTop: "1px solid #1e293b", paddingTop: 24 },
};