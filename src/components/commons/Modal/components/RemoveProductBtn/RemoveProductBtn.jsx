import React from "react";
import { LuTrash2 } from "react-icons/lu";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../../Modal";
import styles from "./RemoveProductBtn.module.css";

function RemoveProductBtn({ handler, product }) {
  return (
    <div className={styles.wrapper}>
      <Modal
        IconButton={<LuTrash2 className={styles.icon} />}
        handler={handler}
        titleButton="Remove"
      >        <div className={styles.warningWrapper}>
          <div className={styles.warningGlow}>
            <FiAlertTriangle className={styles.warningIcon} />
          </div>
        </div>

        <h3 className={styles.title}>Delete Product</h3>
        <p className={styles.description}>
          Are you sure you want to delete{" "}
          <span className={styles.productBadge}>"{product?.title}"</span>? This
          action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

export default RemoveProductBtn;
