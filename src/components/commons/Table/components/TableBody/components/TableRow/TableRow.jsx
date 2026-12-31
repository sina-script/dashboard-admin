import React from "react";
import styles from "./TableRow.module.css";

function TableRow({ children, gridTemplate }) {
  const style = gridTemplate
    ? { gridTemplateColumns: gridTemplate }
    : undefined;

  return (
    <div className={styles.tableRow} style={style}>
      {children}
    </div>
  );
}

export default TableRow;
