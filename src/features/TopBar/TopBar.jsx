import React from "react";
import styles from "./TopBar.module.css";

function TopBar() {
  return (
    <header className={styles.topbar}>

      <div className={styles.profileSection}>
        <div className={styles.avatarRing}>
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
            alt="Profile Avatar"
            className={styles.avatar}
          />
        </div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Sina Developer</span>
          <span className={styles.userRole}>Lead Architect</span>
        </div>
      </div>


      <div className={styles.searchBox}>
        <svg
          className={styles.searchIcon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <input
          type="text"
          placeholder="Search user, product, ticket..."
          className={styles.searchInput}
          readOnly
        />
      </div>
    </header>
  );
}

export default TopBar;
