import React from "react";
import styles from "./TableHead.module.css";

function TableHead({ children, gridTemplate }) {
  const style = gridTemplate ? { gridTemplateColumns: gridTemplate } : undefined;

  return (
    <div className={styles.tableScrollWrapper}>
      <div 
        className={`${styles.tableHead} ${!gridTemplate ? styles.autoColumns : ""}`} 
        style={style}
      >
        {children}
      </div>
    </div>
  );
}

export default TableHead;
