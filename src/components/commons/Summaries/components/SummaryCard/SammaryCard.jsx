import React from "react";
import styles from "./SummaryCard.module.css";
import { FiUsers } from "react-icons/fi";
import { VscPackage } from "react-icons/vsc";
import { LuTicket } from "react-icons/lu";
import { FaRegComment } from "react-icons/fa";

function SummaryCard({ title, member, Icon }) {
  return (
    <div className={styles.card}>
      <div className={styles.info}>
        <span className={styles.title}>{title}</span>
        <span className={styles.member}>{member}</span>
      </div>

      <div className={styles.iconBox}><Icon/></div>

      <span className={styles.accentBorder} />
    </div>
  );
}

export default SummaryCard;
