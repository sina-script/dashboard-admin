import React, { useState } from "react";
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

import RemoveProductBtn from "../../components/commons/Modal/components/RemoveProductBtn/RemoveProductBtn";
import ChangePublicationBtn from "../../components/commons/Modal/components/ChangePublicationBtn/ChangePublicationBtn";

function LastProductsTable() {
  const [mainProducts, setMainProducts] = useState([...products]);

  const LastProductsBtn = () => (
    <Link to="/products" className={styles.showAllBtn}>
      <span>Show All Products</span>
      <FaArrowRightLong className={styles.btnIcon} aria-hidden="true" />
    </Link>
  );

  const removeProduct = (productId) => {
    const newMainProducts = mainProducts.filter((product) => {
      return product.id != productId;
    });

    setMainProducts(newMainProducts);
  };

  const changePublication = (productId) => {
    const newMainProducts = mainProducts.map((product) => {
      if (product.id == productId)
        return {
          ...product,
          publicationStatus:
            product.publicationStatus == "public" ? "private" : "public",
        };
      return product;
    });

    setMainProducts(newMainProducts);
  };


  const getColAlign = (title) => {
    const lower = title.toLowerCase();
    if (lower.includes("title") || lower.includes("name")) return "start";
    return "center";
  };

  return (
    <div className={styles.productsTableWrapper}>
      <Table title="Last Products" button={LastProductsBtn}>
        <div className={styles.tableScroll} dir="ltr">
          <div className={styles.tableGrid}>
            <TableHead>
              {productsTitle.map((title) => (
                <TableHeadCol key={title} align={getColAlign(title)}>
                  {title}
                </TableHeadCol>
              ))}
            </TableHead>

            <TableBody>
              {mainProducts.slice(0, 5).map((product) => (
                <TableRow key={product.id}>

                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span className={styles.idBadge}>{product.id}</span>
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <span className={styles.productTitle} title={product.title}>
                      {product.title}
                    </span>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span className={styles.productPrice}>
                        ${Number(product.price).toLocaleString()}
                      </span>
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.centerCell}>
                      <span
                        className={`${styles.statusBadge} ${
                          product.publicationStatus === "public"
                            ? styles.statusPublic
                            : styles.statusPrivate
                        }`}
                      >
                        {product.publicationStatus}
                      </span>
                    </div>
                  </TableBodyCol>

                  <TableBodyCol>
                    <div className={styles.centerCell}>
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
                    </div>
                  </TableBodyCol>


                  <TableBodyCol>
                    <div className={styles.editActionWrapper}>
                      <RemoveProductBtn
                        handler={() => removeProduct(product.id)}
                        product={product}
                      />
                      <ChangePublicationBtn
                        handler={() => changePublication(product.id)}
                        product={product}
                      />
                    </div>
                  </TableBodyCol>
                </TableRow>
              ))}
            </TableBody>
          </div>
        </div>
      </Table>
    </div>
  );
}

export default LastProductsTable;
