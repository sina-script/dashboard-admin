import React from "react";
import TableHeaderSearchBox from "./components/TableHeaderSearchBox/TableHeaderSearchBox";
import TableHeaderFilter from "./components/TableHeaderFilter/TableHeaderFilter";
import styles from "./TableHeader.module.css";

function TableHeader({ title, button }) {
  return (
    <header className={styles.header}>

      <div className={styles.titleWrapper}>
        <div className={styles.accentBar}></div>
        <h2 className={styles.title}>{title}</h2>
      </div>


      <div className={styles.actions}>
        {button ? (
          button()
        ) : (
          <div className={styles.controlsGroup}>
            <TableHeaderSearchBox />
            <TableHeaderFilter />
          </div>
        )}
      </div>
    </header>
  );
}

export default TableHeader;
