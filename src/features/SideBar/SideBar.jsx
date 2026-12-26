import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./SideBar.module.css";
import { TbIrregularPolyhedron } from "react-icons/tb";
import menus from "../../data/menus";

function SideBar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandContainer}>
        <div className={styles.logoBadge}>
          <TbIrregularPolyhedron />
        </div>
        <div className={styles.brandTitleWrap}>
          <h1 className={styles.brandTitle}>
            Amber<span>Desk</span>
          </h1>
          <span className={styles.brandSubtitle}>dashboard admin</span>
        </div>
      </div>

      <nav className={styles.navMenu}>
        <span className={styles.navCategory}>MAIN MENU</span>

        {menus.map((menu) => (
          <NavLink
            key={menu.id}
            to={menu.route}
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.navLinkActive : ""}`
            }
          >
            <span className={styles.navIcon}>{menu.icon}</span>
            <span className={styles.navText}>{menu.title}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default SideBar;
