import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./SideBar.module.css";
import { TbIrregularPolyhedron } from "react-icons/tb";

function SideBar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandContainer}>
        <div className={styles.logoBadge}><TbIrregularPolyhedron /></div>
        <div className={styles.brandTitleWrap}>
          <h1 className={styles.brandTitle}>
            Amber<span>Desk</span>
          </h1>
          <span className={styles.brandSubtitle}>dashboard admin</span>
        </div>
      </div>

      <nav className={styles.navMenu}>
        <span className={styles.navCategory}>MAIN MENU</span>

        <NavLink to="/" className={styles.navLink}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="7" height="9"></rect>
            <rect x="14" y="3" width="7" height="5"></rect>
            <rect x="14" y="12" width="7" height="9"></rect>
            <rect x="3" y="16" width="7" height="5"></rect>
          </svg>
          <span className={styles.navText}>Dashboard</span>
          <span className={styles.activeGlow}></span>
        </NavLink>

        <NavLink to="/users" className={styles.navLink}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
          <span className={styles.navText}>Users</span>
        </NavLink>

        <NavLink to="/products" className={styles.navLink}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-2z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
          <span className={styles.navText}>Products</span>
        </NavLink>

        <NavLink to="/tickets" className={styles.navLink}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"></path>
          </svg>
          <span className={styles.navText}>Tickets</span>
        </NavLink>

        <NavLink to="/comments" className={styles.navLink}>
          <svg
            className={styles.navIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
          </svg>
          <span className={styles.navText}>Comments</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default SideBar;
