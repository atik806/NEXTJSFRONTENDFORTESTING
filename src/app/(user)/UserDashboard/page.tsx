"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./styles.module.css";


export default function UserPage() {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        setUsername(parsedUser.name || "");
      } catch (e) {
        console.error("Error parsing user data", e);
      }
    }
  }, []);

  return (
    <div className={styles.dashboard}>
      {/* Navbar */}
      <nav className={styles.navbar}>
        <h2 className={styles.logo}>✈️ TravelMate</h2>

        <div className={styles.navLinks}>
          <Link href="/UserDashboard" className={styles.activeLink}>
            Dashboard
          </Link>

          <Link href="/Trips" className={styles.navLink}>
            My Trips
          </Link>

          <Link href="/Bookings" className={styles.navLink}>
            Bookings
          </Link>
          <Link href = "/NewTrip" className={styles.navLink}>
            + New Trip
          </Link>
          <Link href="/Profile" className={styles.navLink}>
            Profile
          </Link>

          <div className={styles.avatar}>
            {username
              ? username.charAt(0).toUpperCase()
              : "U"}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={styles.main}>
        {/* Welcome */}
        <section className={styles.welcome}>
          <div>
            <p className={styles.welcomeSmall}>
              WELCOME BACK 👋
            </p>

            <h1>
              Hello, {username || "Traveler"}!
            </h1>

            <p className={styles.welcomeText}>
              Ready to plan your next adventure?
            </p>
          </div>

          <div className={styles.welcomeIcon}>🌍</div>
        </section>

        {/* Statistics */}
        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon}>🗺️</div>
            <p>Total Trips</p>
            <h2>4</h2>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>📅</div>
            <p>Upcoming Trips</p>
            <h2 className={styles.blue}>2</h2>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>🏨</div>
            <p>Bookings</p>
            <h2 className={styles.purple}>5</h2>
          </div>

          <div className={styles.statCard}>
            <div className={styles.statIcon}>💰</div>
            <p>Travel Budget</p>
            <h2 className={styles.green}>$1,250</h2>
          </div>
        </section>

        {/* Main Grid */}
        <section className={styles.contentGrid}>
          {/* Upcoming Trip */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2>Upcoming Trip</h2>

              <Link href="/Trips" className={styles.viewLink}>
                View All
              </Link>
            </div>

            <div className={styles.tripCard}>
              <span className={styles.badge}>
                UPCOMING
              </span>

              <h2>Cox's Bazar 🏖️</h2>

              <p>📅 25 August - 28 August, 2026</p>
              <p>👥 2 Travelers</p>
              <p>🏨 Hotel Reserved</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className={styles.card}>
            <h2>Quick Actions</h2>

            <Link href="/NewTrip" className={styles.primaryButton}>
              + Plan New Trip
            </Link>

            <Link href="/Bookings" className={styles.secondaryButton}>
              🏨 View Bookings
            </Link>

            <Link href="/Profile" className={styles.secondaryButton}>
              👤 My Profile
            </Link>
          </div>
        </section>

        {/* Destinations */}
        <section className={styles.card}>
          <h2>Popular Destinations 🌎</h2>

          <div className={styles.destinationGrid}>
            {[
              ["🏖️", "Cox's Bazar", "Beach"],
              ["🏔️", "Sajek Valley", "Mountains"],
              ["🌳", "Sundarbans", "Nature"],
              ["🏙️", "Dhaka", "City"],
            ].map(([icon, name, type]) => (
              <div
                key={name}
                className={styles.destination}
              >
                <div className={styles.destinationIcon}>
                  {icon}
                </div>

                <h3>{name}</h3>

                <p>{type}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Logout */}
        <div className={styles.logoutContainer}>
          <Link
            href="/UserLogin"
            className={styles.logout}
          >
            Logout
          </Link>
        </div>
      </main>
    </div>
  );
}