import React from "react";
import { MdOutlineChangeCircle, MdPublishedWithChanges } from "react-icons/md";
import Modal from "../../Modal"; 
import styles from "./ChangePublicationBtn.module.css";

function ChangePublicationBtn({handler, product }) {
  return (
    <div className={styles.wrapper}>
      <Modal IconButton={<MdOutlineChangeCircle className={styles.icon}/>} handler={handler} titleButton="Change">

        <div className={styles.warningWrapper}>
          <div className={styles.warningGlow} />
          <div className={styles.warningCircle}>
            <MdPublishedWithChanges className={styles.warningIcon} />
          </div>
        </div>


        <h3 className={styles.title}>Change Publication</h3>


        <p className={styles.desc}>
          Are you sure you want to change the publication status of{" "}
          <span className={styles.productBadge}>
            {product?.title ?? "Product"}
          </span>
          ?
        </p>
      </Modal>
    </div>
  );
}

export default ChangePublicationBtn;
