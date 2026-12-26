import React from "react";
import styles from "./ChartsTooltip.module.css";

function ChartsTooltip({ name, value }) {
  if (value === undefined || value === null) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.borderGlow}></div>

      <div className={styles.card}>
        <div className={styles.header}>
          <span className={styles.categoryName}>{name}</span>
        </div>

        <div className={styles.lightBar}></div>

        <div className={styles.statRow}>
          <div className={styles.metaCol}>
            <span className={styles.metricLabel}>VALUE</span>
          </div>
          <span className={styles.numericValue}>{value}</span>
        </div>
      </div>
    </div>
  );
}

export default ChartsTooltip;
