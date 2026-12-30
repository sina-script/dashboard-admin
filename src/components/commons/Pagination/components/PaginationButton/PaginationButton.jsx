import React from "react";
import styles from "./PaginationButton.module.css";

function PaginationButton({ value, activate, handler }) {
  return (
    <button
      type="button"
      className={`${styles.pageBtn} ${activate ? styles.active : ""}`}
      onClick={handler}
    >
      <span className={styles.value}>{value}</span>
    </button>
  );
}

export default PaginationButton;
