import React from "react";
import styles from "./ScoreCard.module.css";

export default function ScoreCard({ label, value, sub, accent }) {
  return (
    <div className={styles.card}>
      <p className={styles.label}>{label}</p>
      <p
        className={styles.value}
        style={accent ? { color: "var(--color-primary)" } : {}}
      >
        {value}
      </p>
      {sub && <p className={styles.sub}>{sub}</p>}
    </div>
  );
}
