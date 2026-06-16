import { useEffect } from "react";

function Home() {

  // Set theme on load
  useEffect(() => {
    document.body.className = "light";
  }, []);

  return (
    <div className="container">

      {/* HERO SECTION */}
      <div className="card" style={{ textAlign: "center", padding: "60px 20px" }}>

        <h1 style={{ fontSize: "3rem", fontWeight: "700" }}>
          📊 AttendX
        </h1>

        <p style={{ fontSize: "1.2rem", marginTop: "10px", opacity: 0.8 }}>
          Smart Attendance & Assignment Tracking System
        </p>

        <p style={{ marginTop: "15px", color: "#666" }}>
          Track attendance, predict safe leaves, and manage academics efficiently.
        </p>

        <button className="btn" style={{ marginTop: "25px" }}>
          🚀 Launch Dashboard
        </button>

      </div>

      {/* FEATURES SECTION */}
      <div className="card">

        <h2>✨ Features</h2>

        <ul style={{ marginTop: "10px", lineHeight: "1.8" }}>
          <li>📊 Smart Attendance Calculator</li>
          <li>🧠 Safe Leave Predictor</li>
          <li>📚 Assignment Tracker</li>
          <li>📈 Analytics Dashboard</li>
          <li>🌙 Dark Mode Support</li>
        </ul>

      </div>

      {/* WHY SECTION */}
      <div className="card">

        <h2>🎯 Why AttendX?</h2>

        <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
          Many students lose marks due to low attendance tracking.
          AttendX solves this problem with smart prediction,
          clean UI, and real-time academic insights.
        </p>

      </div>

      {/* FOOTER SECTION */}
      <div className="card" style={{ textAlign: "center" }}>

        <h3>💡 Built for Innovation Challenge</h3>
        <p>Team Elite Forums • 2026</p>

      </div>

    </div>
  );
}

export default Home;