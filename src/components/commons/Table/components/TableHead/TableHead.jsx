import React from "react";
import styles from "./TableHead.module.css";

function TableHead({ children }) {
  return (
    <div className={styles.tableHead}>
      {children}
    </div>
  );
}

export default TableHead;
