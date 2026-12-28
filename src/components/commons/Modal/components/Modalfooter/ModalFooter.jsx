import React from "react";
import styles from "./ModalFooter.module.css";

function ModalFooter({ closeModal, handler, titleButton }) {
  return (
    <div className={styles.footerContainer}>
      <button type="button" className={styles.cancelBtn} onClick={closeModal}>
        Cancel
      </button>
      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => {
          handler();
          closeModal();
        }}
      >
        {titleButton}
      </button>
    </div>
  );
}

export default ModalFooter;
