import React from "react";
import TableHeader from "./components/TableHeader/TableHeader";
import styles from "./Table.module.css";
import Pagination from "../../commons/Pagination/Pagination"

function Table({ title, button, children ,pagination}) {
  return (
    <div className={styles.tableContainer}>
      <div className={styles.tableCard}>
        <div className={styles.glowLine}></div>
        <TableHeader title={title} button={button} />
        <div className={styles.tableContent}>{children}</div>
        <Pagination items={pagination.items} setItems={pagination.setItems} itemsPerPage={pagination.itemPerPage}/>
      </div>
    </div>
  );
}

export default Table;
