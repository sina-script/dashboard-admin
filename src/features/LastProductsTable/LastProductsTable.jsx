import React from "react";
import Table from "../../components/commons/Table/Table";
import { Link } from "react-router-dom";
import styles from "./LastProductsTable.module.css";
import { FaArrowRightLong } from "react-icons/fa6";
import { productsTitle } from "../../data/products";
import TableHead from "../../components/commons/Table/components/TableHead/TableHead";
import TableHeadCol from "../../components/commons/Table/components/TableHead/components/TableHeadCol/TableHeadCol";

function LastProductsTable() {
  const LastProductsBtn = () => {
    return (
      <Link to="/products" className={styles.showAllBtn}>
        <span>Show All Products</span>
        <FaArrowRightLong className={styles.btnIcon} />
      </Link>
    );
  };

  return (
    <div>
      <Table title="Last Products" button={LastProductsBtn}>
        <TableHead>
          {productsTitle.map((productTitle) => {
            return (
              <TableHeadCol key={productTitle}>{productTitle}</TableHeadCol>
            );
          })}
        </TableHead>
        {/* 
        <TableBody></TableBody> */}
      </Table>
    </div>
  );
}

export default LastProductsTable;
