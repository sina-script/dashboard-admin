import React from "react";
import styles from "./Summaries.module.css";
import { generateSummariesData } from "../../../utils/dashboard_data";
import SummaryCard from "./components/SummaryCard/SammaryCard";

function Summaries() {
  return (
    <div className={styles.summariesContainer}>
      {generateSummariesData(12, 8, 4, 16).map((summary) => {
        return <SummaryCard key={summary.id} {...summary} />;
      })}
    </div>
  );
}

export default Summaries;
