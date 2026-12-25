import React from "react";
import styles from "./Header.module.css";

function Header({ title, buttonValue }) {
  return (
    <header className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      {buttonValue ? (
        <button className={styles.actionBtn}>{buttonValue}</button>
      ) : (
        ""
      )}
    </header>
  );
}

export default Header;
