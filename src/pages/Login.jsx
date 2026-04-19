import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import styles from "./Login.module.css";

export default function Login() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { dispatch } = useApp();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (!name || !email) return;
    dispatch({ type: "REGISTER_USER", payload: { name, email } });
    navigate("/");
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.logoBox}>
          <div className={styles.logoWrap}>
            <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="7" fill="var(--purple)" />
              <path
                d="M8 20L14 8L20 20M10.5 16h7"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
        <h1 className={styles.title}>Welcome to AptitudePrep</h1>
        <p className={styles.subtitle}>
          Register your email to track performance and receive detailed score
          reports.
        </p>

        <form onSubmit={handleRegister} className={styles.form}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input
              type="email"
              placeholder="john@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <button type="submit" className={styles.btn}>
            Start Practicing →
          </button>
        </form>
      </div>
    </div>
  );
}
