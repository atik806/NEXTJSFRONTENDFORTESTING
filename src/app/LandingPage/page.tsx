"use client";

import Link from "next/link";

export default function LandingPage() {
    return (
        <div
  style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg, #e0f2fe, #f8fafc)",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b",
  }}
>
  {/* Navbar */}
  <nav
    style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "20px 8%",
      background: "#ffffff",
      boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
    }}
  >
    <h2 style={{ margin: 0, color: "#0284c7" }}>
      TravelMate ✈️
    </h2>

    <div style={{ display: "flex", gap: "25px" }}>
      <Link
        href="/UserLogin"
        style={{
          textDecoration: "none",
          color: "#334155",
          border: "1px solid #cbd5e1",
            padding: "10px 18px",
            borderRadius: "8px",
            
          fontWeight: "500",
        }}
      >
        Login
      </Link>

      <Link
        href="/CreateAccount"
        style={{
          textDecoration: "none",
          background: "#0284c7",
          color: "#fff",
          padding: "10px 18px",
          borderRadius: "8px",
          fontWeight: "600",
        }}
      >
        Sign Up
      </Link>
    </div>
  </nav>

  {/* Hero Section */}
  <section
    style={{
      textAlign: "center",
      padding: "90px 20px 70px",
      maxWidth: "900px",
      margin: "0 auto",
    }}
  >
    <p
      style={{
        color: "#0284c7",
        fontWeight: "600",
        fontSize: "16px",
        marginBottom: "10px",
      }}
    >
      🌍 YOUR JOURNEY, OUR MANAGEMENT
    </p>

    <h1
      style={{
        fontSize: "52px",
        lineHeight: "1.15",
        margin: "10px 0 20px",
        color: "#0f172a",
      }}
    >
      Plan Your Journey.
      <br />
      <span style={{ color: "#0284c7" }}>
        Travel Without Limits.
      </span>
    </h1>

    <p
      style={{
        fontSize: "18px",
        lineHeight: "1.7",
        color: "#64748b",
        maxWidth: "650px",
        margin: "0 auto 35px",
      }}
    >
      Manage your trips, destinations, bookings, schedules, and travel
      activities all in one place. Make every journey easier, smarter,
      and more enjoyable.
    </p>

    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap",
      }}
    >
      <Link
        href="/CreateAccount"
        style={{
          display: "inline-block",
          padding: "14px 28px",
          background: "#0284c7",
          color: "#fff",
          textDecoration: "none",
          borderRadius: "10px",
          fontWeight: "600",
          fontSize: "16px",
          boxShadow: "0 8px 20px rgba(2,132,199,0.25)",
        }}
      >
        Get Started 🚀
      </Link>

      <Link
        href="/UserLogin"
        style={{
          display: "inline-block",
          padding: "14px 28px",
          background: "#fff",
          color: "#0284c7",
          textDecoration: "none",
          border: "1px solid #bae6fd",
          borderRadius: "10px",
          fontWeight: "600",
          fontSize: "16px",
        }}
      >
        Sign In
      </Link>
    </div>
  </section>

  {/* Features */}
  <section
    style={{
      maxWidth: "1100px",
      margin: "0 auto",
      padding: "30px 20px 80px",
    }}
  >
    <h2
      style={{
        textAlign: "center",
        fontSize: "32px",
        marginBottom: "40px",
        color: "#0f172a",
      }}
    >
      Everything You Need for Better Travel
    </h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
      }}
    >
      {/* Feature 1 */}
      <div
        style={{
          background: "#fff",
          padding: "30px 25px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "15px" }}>
          🗺️
        </div>

        <h3>Plan Trips</h3>

        <p style={{ color: "#64748b", lineHeight: "1.6" }}>
          Create and organize your travel plans with destinations,
          dates, activities, and schedules.
        </p>
      </div>

      {/* Feature 2 */}
      <div
        style={{
          background: "#fff",
          padding: "30px 25px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "15px" }}>
          🏨
        </div>

        <h3>Manage Bookings</h3>

        <p style={{ color: "#64748b", lineHeight: "1.6" }}>
          Keep your hotels, transportation, and other travel
          bookings organized in one place.
        </p>
      </div>

      {/* Feature 3 */}
      <div
        style={{
          background: "#fff",
          padding: "30px 25px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "15px" }}>
          📅
        </div>

        <h3>Track Schedules</h3>

        <p style={{ color: "#64748b", lineHeight: "1.6" }}>
          Stay on top of your travel dates, activities, and
          important trip schedules.
        </p>
      </div>

      {/* Feature 4 */}
      <div
        style={{
          background: "#fff",
          padding: "30px 25px",
          borderRadius: "15px",
          textAlign: "center",
          boxShadow: "0 5px 20px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: "40px", marginBottom: "15px" }}>
          💰
        </div>

        <h3>Manage Expenses</h3>

        <p style={{ color: "#64748b", lineHeight: "1.6" }}>
          Keep track of your travel expenses and manage your
          trip budget more effectively.
        </p>
      </div>
    </div>
  </section>

  {/* CTA */}
  <section
    style={{
      background: "#0284c7",
      color: "#fff",
      textAlign: "center",
      padding: "60px 20px",
    }}
  >
    <h2 style={{ fontSize: "32px", marginBottom: "15px" }}>
      Ready to Start Your Next Adventure?
    </h2>

    <p
      style={{
        fontSize: "17px",
        opacity: 0.9,
        marginBottom: "25px",
      }}
    >
      Create your account and start managing your journeys today.
    </p>

    <Link
      href="/CreateAccount"
      style={{
        display: "inline-block",
        background: "#fff",
        color: "#0284c7",
        padding: "13px 25px",
        borderRadius: "8px",
        textDecoration: "none",
        fontWeight: "700",
      }}
    >
      Create Your Account
    </Link>
  </section>

  {/* Footer */}
  <footer
    style={{
      textAlign: "center",
      padding: "25px",
      background: "#0f172a",
      color: "#94a3b8",
      fontSize: "14px",
    }}
  >
    © 2026 TravelMate. Make every journey memorable. ✈️
  </footer>
</div>
    );
}

