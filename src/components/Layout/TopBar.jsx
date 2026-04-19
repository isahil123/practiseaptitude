import React, { useEffect, useState } from "react";
import { Menu, Sun, Moon } from "lucide-react";
import styles from "./TopBar.module.css";

export default function TopBar({ onMenuClick }) {
  const [dark, setDark] = useState(
    () => document.documentElement.getAttribute("data-theme") === "dark",
  );

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute(
      "data-theme",
      next ? "dark" : "light",
    );
  };

  return (
    <header className={styles.bar}>
      <button className={styles.menuBtn} onClick={onMenuClick}>
        <Menu size={18} />
      </button>
      <span className={styles.title}>AptitudePrep — Placement Practice</span>
      <div className={styles.pill}>
        <span className={styles.pillDot} />
        Placement Season 2026
      </div>
      <button className={styles.themeBtn} onClick={toggle}>
        {dark ? <Sun size={17} /> : <Moon size={17} />}
      </button>
    </header>
  );
}
