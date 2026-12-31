import React from "react";
import { LuTrash2 } from "react-icons/lu";
import { FiAlertTriangle } from "react-icons/fi";
import Modal from "../../Modal";
import styles from "./RemoveUserBtn.module.css";

function RemoveUserBtn({ handler, user }) {
  const fullName = `${user?.firstname || ""} ${user?.lastname || ""}`.trim();

  return (
    <div className={styles.wrapper}>
      <Modal
        IconButton={<LuTrash2 className={styles.icon} />}
        handler={handler}
        titleButton="Remove"
      >
        <div className={styles.warningWrapper}>
          <div className={styles.warningGlow}>
            <FiAlertTriangle className={styles.warningIcon} />
          </div>
        </div>

        <h3 className={styles.title}>Delete User</h3>
        <p className={styles.description}>
          Are you sure you want to delete{" "}
          <span className={styles.userBadge}>"{fullName}"</span>? This
          action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

export default RemoveUserBtn;
