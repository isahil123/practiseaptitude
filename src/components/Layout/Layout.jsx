import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import TopBar from "./TopBar.jsx";
import styles from "./Layout.module.css";

export default function Layout() {
  const [open, setOpen] = useState(true);
  return (
    <div className={`${styles.shell} ${!open ? styles.shellCollapsed : ""}`}>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className={styles.main}>
        <TopBar onMenuClick={() => setOpen((o) => !o)} sidebarOpen={open} />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
