import React from "react";
import { MdOutlineChangeCircle } from "react-icons/md";
import Modal from "../../Modal";
import styles from "./ChangePublicationBtn.module.css";

function ChangePublicationBtn() {
  return (
    <div className={styles.wrapper}>
      <Modal
        IconButton={<MdOutlineChangeCircle className={styles.icon} />}
      />
    </div>
  );
}

export default ChangePublicationBtn;
