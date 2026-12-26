import React from "react";
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import styles from "./LastProductsTable.module.css";
import { products, productsTitle } from "../../data/products";

import Table from "../../components/commons/Table/Table";
import TableHead from "../../components/commons/Table/components/TableHead/TableHead";
import TableHeadCol from "../../components/commons/Table/components/TableHead/components/TableHeadCol/TableHeadCol";
import TableBody from "../../components/commons/Table/components/TableBody/TableBody";
import TableRow from "../../components/commons/Table/components/TableBody/components/TableRow/TableRow";
import TableBodyCol from "../../components/commons/Table/components/TableBody/components/TableBodyCol/TableBodyCol";

function LastProductsTable() {
  const LastProductsBtn = () => (
    <Link to="/products" className={styles.showAllBtn}>
      <span>Show All Products</span>
      <FaArrowRightLong className={styles.btnIcon} />
    </Link>
  );

  return (
    <div className={styles.productsTableWrapper}>
      <Table title="Last Products" button={LastProductsBtn}>
        <div className={styles.tableScroll}>
          {/* Header Row */}
          <TableHead>
            {productsTitle.map((title) => (
              <TableHeadCol key={title}>{title}</TableHeadCol>
            ))}
          </TableHead>

          {/* Body Rows */}
          <TableBody>
            {products.slice(0, 10).map((product) => (
              <TableRow key={product.id}>
                {/* 1. ID */}
                <TableBodyCol>
                  <span className={styles.idBadge}>{product.id}</span>
                </TableBodyCol>

                {/* 2. Title */}
                <TableBodyCol>
                  <span className={styles.productTitle} title={product.title}>
                    {product.title}
                  </span>
                </TableBodyCol>

                {/* 3. Price */}
                <TableBodyCol>
                  <span className={styles.productPrice}>
                    ${product.price.toLocaleString()}
                  </span>
                </TableBodyCol>

                {/* 4. Publication Status */}
                <TableBodyCol>
                  <span
                    className={`${styles.statusBadge} ${
                      product.publicationStatus === "public"
                        ? styles.statusPublic
                        : styles.statusPrivate
                    }`}
                  >
                    {product.publicationStatus}
                  </span>
                </TableBodyCol>

                {/* 5. Image */}
                <TableBodyCol>
                  <div className={styles.imagePlaceholder}>
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.title}
                        className={styles.productImg}
                        loading="lazy"
                      />
                    ) : (
                      <span>IMG</span>
                    )}
                  </div>
                </TableBodyCol>
              </TableRow>
            ))}
          </TableBody>
        </div>
      </Table>
    </div>
  );
}

export default LastProductsTable;
