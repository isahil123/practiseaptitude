import React from "react";
import styles from "./Badge.module.css";

const colorMap = {
  Easy: styles.green,
  Medium: styles.yellow,
  Hard: styles.red,
  Quantitative: styles.blue,
  Logical: styles.purple,
  Verbal: styles.teal,
};

export default function Badge({ label }) {
  return (
    <span className={`${styles.badge} ${colorMap[label] || styles.teal}`}>
      {label}
    </span>
  );
}
