import React from "react";
import styles from "./TableHead.module.css";

function TableHead({ children }) {
  return (
    <thead className={styles.tableHead}>
      <tr className={styles.headRow}>
        {children}
      </tr>
    </thead>
  );
}

export default TableHead;
