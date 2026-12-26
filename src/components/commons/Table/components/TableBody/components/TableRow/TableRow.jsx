import React from "react";
import styles from "./TableRow.module.css";

function TableRow({ children }) {
  return <div className={styles.tableRow}>{children}</div>;
}

export default TableRow;
