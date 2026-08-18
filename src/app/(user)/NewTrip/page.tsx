"use client";

import styles from "./styles.module.css";

export default function CreateTrip() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.icon}>✈️</div>

          <h1>Create New Trip</h1>

          <p>
            Plan your next adventure by adding your trip details.
          </p>
        </div>

        <form className={styles.form}>
          <div className={styles.inputGroup}>
            <label htmlFor="tripName">Trip Name</label>
            <input
              type="text"
              id="tripName"
              name="tripName"
              placeholder="e.g. Cox's Bazar Vacation"
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="destination">Destination</label>
            <input
              type="text"
              id="destination"
              name="destination"
              placeholder="e.g. Cox's Bazar, Bangladesh"
              required
            />
          </div>

          <div className={styles.dateGrid}>
            <div className={styles.inputGroup}>
              <label htmlFor="startDate">Start Date</label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="endDate">End Date</label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                required
              />
            </div>
          </div>

          <button type="submit" className={styles.button}>
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
}