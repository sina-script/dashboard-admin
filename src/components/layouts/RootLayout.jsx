import React from "react";
import { Outlet } from "react-router-dom";
import TopBar from "../../features/TopBar/TopBar";
import SideBar from "../../features/SideBar/SideBar";
import styles from "./RootLayout.module.css";

function RootLayout() {
  return (
    <div className={styles.layoutWrapper}>
      <section className={styles.mainSection}>
        <TopBar />
        <main className={styles.pageContent}>
          <Outlet />
        </main>
      </section>
      <SideBar />
    </div>
  );
}

export default RootLayout;
