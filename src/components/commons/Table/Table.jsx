import React from "react";
import TableHeader from "./components/TableHeader/TableHeader";
import styles from "./Table.module.css";

function Table({ title, button = null, children }) {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableCard}>
        <div className={styles.glowLine}></div>

        <TableHeader title={title} button={button} />

        <div className={styles.tableContent}>{children}</div>
      </div>
    </div>
  );
}

export default Table;
