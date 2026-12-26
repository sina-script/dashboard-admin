import React from "react";
import styles from "./TableBodyCol.module.css";

function TableBodyCol({ children }) {
  return <div className={styles.tableCol}>{children}</div>;
}

export default TableBodyCol;
