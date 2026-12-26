import React from "react";
import Table from "../../components/commons/Table/Table";
import { Link } from "react-router-dom";
import styles from "./LastProductsTable.module.css";

function LastProductsTable() {
  const LastProductsBtn = () => {
    return (
      <Link to="/products" className={styles.showAllBtn}>
        <span>Show All Products</span>
        <svg
          className={styles.btnIcon}
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12"></line>
          <polyline points="12 5 19 12 12 19"></polyline>
        </svg>
      </Link>
    );
  };

  return (
    <div>
      <Table title="Last Products" button={LastProductsBtn} />
    </div>
  );
}

export default LastProductsTable;
