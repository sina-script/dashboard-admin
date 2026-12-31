import React from "react";
import styles from "./TableHeadCol.module.css";

function TableHeadCol({ children, align = "start" }) {
  return (
    <div className={`${styles.headCol} ${align === "center" ? styles.center : ""}`}>
      {children}
    </div>
  );
}

export default TableHeadCol;
