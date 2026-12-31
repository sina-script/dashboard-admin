import React, { useState } from "react";
import { createPortal } from "react-dom";
import { IoClose } from "react-icons/io5";
import styles from "./Modal.module.css";
import ModalFooter from "./components/Modalfooter/ModalFooter";

function Modal({ IconButton, children, handler, titleButton }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className={styles.modalRoot}>
      <button type="button" className={styles.triggerBtn} onClick={openModal}>
        {IconButton}
      </button>

      {isModalOpen &&
        createPortal(
          <div className={styles.backdrop} onClick={closeModal}>
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className={styles.closeBtn}
                aria-label="Close"
                onClick={closeModal}
              >
                <IoClose />
              </button>

              <div className={styles.body}>{children}</div>
              <ModalFooter
                closeModal={closeModal}
                handler={handler}
                titleButton={titleButton}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default Modal;
