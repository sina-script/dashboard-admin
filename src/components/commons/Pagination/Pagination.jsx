import React, { useEffect, useState } from "react";
import Paginationbutton from "./components/PaginationButton/PaginationButton";
import styles from "./Pagination.module.css";

function Pagination({ items, setItems, itemsPerPage }) {
  const [pageNumber, setPageNumber] = useState(1);
  const PaginationBtnNumber = Math.ceil(items.length / itemsPerPage);

  useEffect(() => {
    const startItem = (pageNumber - 1) * itemsPerPage;
    const endItem = pageNumber * itemsPerPage;
    const paginationList = items.slice(startItem, endItem);
    setItems(paginationList);
  }, [pageNumber]);

  const renderPaginationButtons = () => {
    let PaginationBtnList = [];
    for (let c = 1; c <= PaginationBtnNumber; c++) {
      PaginationBtnList.push(c);
    }

    return PaginationBtnList;
  };

  return (
    <div className={styles.paginationContainer}>
      <button
        type="button"
        className={pageNumber==1?styles.disabledNavBtn:styles.navBtn}
        onClick={() => {
          if (pageNumber > 1) {
            setPageNumber(pageNumber - 1);
          }
        }}
      >
        previous
      </button>

      {renderPaginationButtons().map((button) => {
        return (
          <Paginationbutton
            key={button}
            value={button}
            activate={pageNumber == button ? true : false}
            handler={() => setPageNumber(button)}
          />
        );
      })}

      <button
        type="button"
        className={
          pageNumber == PaginationBtnNumber
            ? styles.disabledNavBtn
            : styles.navBtn
        }
        onClick={() => {
          if (pageNumber < PaginationBtnNumber) {
            setPageNumber(pageNumber + 1);
          }
        }}
      >
        next
      </button>
    </div>
  );
}

export default Pagination;
