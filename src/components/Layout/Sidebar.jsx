import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";
import { companies } from "../../data/companies.js";
import { Home, BarChart2, LogOut, Zap } from "lucide-react";
import styles from "./Sidebar.module.css";

export default function Sidebar({ open }) {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const user = state.user;
  const sessions = state.sessions || [];

  if (!open) return null;

  return (
    <aside className={styles.sidebar}>
      {/* Brand */}
      <div className={styles.brand}>
        <div className={styles.brandIcon}>
          <Zap size={18} />
        </div>
        <div>
          <div className={styles.brandTitle}>AptitudePrep</div>
          <div className={styles.brandSub}>Campus Placement Platform</div>
        </div>
      </div>

      {/* Main Nav */}
      <div className={styles.navLabel}>Menu</div>
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
        }
      >
        <Home size={16} /> Home
      </NavLink>
      <NavLink
        to="/performance"
        className={({ isActive }) =>
          `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
        }
      >
        <BarChart2 size={16} /> Performance
        {sessions.length > 0 && (
          <span className={styles.navCount}>{sessions.length}</span>
        )}
      </NavLink>

      <div className={styles.divider} />

      {/* Companies */}
      <div className={styles.navLabel}>Companies</div>
      {companies.map((c) => (
        <button
          key={c.id}
          className={styles.navItem}
          onClick={() => navigate(`/practice/${c.id}`)}
        >
          <span className={styles.navDot} style={{ color: c.color }} />
          {c.name}
          <span className={styles.navCount}>{c.categories.length * 10}</span>
        </button>
      ))}

      {/* User */}
      {user && (
        <div className={styles.userBox}>
          <div className={styles.avatar}>{user.name?.[0]?.toUpperCase()}</div>
          <div>
            <div className={styles.userName}>{user.name}</div>
            <div className={styles.userEmail}>{user.email}</div>
          </div>
          <button
            className={styles.logoutBtn}
            title="Logout"
            onClick={() => {
              dispatch({ type: "LOGOUT" });
              navigate("/login");
            }}
          >
            <LogOut size={15} />
          </button>
        </div>
      )}
    </aside>
  );
}
