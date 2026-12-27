import React from "react";
import styles from "./TableHeadCol.module.css";

function TableHeadCol({ children }) {
  return (
    <div className={styles.headCol}>
      {children}
    </div>
  );
}

export default TableHeadCol;
