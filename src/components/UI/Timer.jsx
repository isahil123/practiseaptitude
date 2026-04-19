import React from "react";
import styles from "./Timer.module.css";

export default function Timer({ seconds, total }) {
  const pct = (seconds / total) * 100;
  const color =
    pct > 50
      ? "var(--color-success)"
      : pct > 25
        ? "var(--color-warning)"
        : "var(--color-error)";
  return (
    <div className={styles.wrap}>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <span className={styles.label} style={{ color }}>
        {seconds}s
      </span>
    </div>
  );
}
