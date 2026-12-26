import React from "react";
import styles from "./TableHeaderFilter.module.css";

function TableHeaderFilter() {
  return (
    <button type="button" className={styles.filterBtn}>
      <span className={styles.filterText}>Filter</span>
      <span className={styles.divider}></span>
      <span className={styles.iconWrapper}>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
        </svg>
      </span>
    </button>
  );
}

export default TableHeaderFilter;
