import React from "react";
import styles from "./Header.module.css";
import { useNavigate } from "react-router-dom";

function Header({ title, buttonValue = "", path = "" }) {
  const navigate = useNavigate();

  const redirect = (redirectPath) => {
    navigate(redirectPath);
  };

  return (
    <header className={styles.header}>
      <h2 className={styles.title}>{title}</h2>
      {buttonValue ? (
        <button className={styles.actionBtn} onClick={() => redirect(path)}>
          {buttonValue}
        </button>
      ) : (
        ""
      )}
    </header>
  );
}

export default Header;
