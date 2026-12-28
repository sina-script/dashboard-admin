import React from "react";
import { MdOutlineChangeCircle, MdPublishedWithChanges } from "react-icons/md";
import Modal from "../../Modal"; // اگر کنار هم در پوشه Modal هستند یک پله عقب بروید
import styles from "./ChangePublicationBtn.module.css";

function ChangePublicationBtn({handler, product }) {
  return (
    <div className={styles.wrapper}>
      <Modal IconButton={<MdOutlineChangeCircle className={styles.icon}/>} handler={handler} titleButton="Change">
        {/* آیکون نئونی بالای متن */}
        <div className={styles.warningWrapper}>
          <div className={styles.warningGlow} />
          <div className={styles.warningCircle}>
            <MdPublishedWithChanges className={styles.warningIcon} />
          </div>
        </div>

        {/* تیتر مدال */}
        <h3 className={styles.title}>Change Publication</h3>

        {/* متن و برچسب نام محصول */}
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
