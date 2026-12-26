import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
  LabelList,
  Tooltip,
} from "recharts";
import styles from "./Charts.module.css";
import { generateChartsData } from "../../../utils/dashboard_data";
import ChartsTooltip from "./components/ChartsTooltip/ChartsTooltip";

const chartData = generateChartsData(42, 18, 34, 26);

function Charts() {
  return (
    <div className={styles.chartPanel}>
      <div className={styles.cornerAccent}>
        <span className={styles.accentAmber}></span>
        <span className={styles.accentAmber}></span>
        <span className={styles.accentGreen}></span>
        <span className={styles.accentGreen}></span>
      </div>

      <div className={styles.chartWrapper}>
        <ResponsiveContainer width="100%" height={340}>
          <BarChart
            data={chartData}
            margin={{ top: 35, right: 20, left: -15, bottom: 25 }}
            barCategoryGap="25%"
          >
            <defs>
              <linearGradient id="amberGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7b1a" stopOpacity={1} />
                <stop offset="70%" stopColor="#ff5500" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#cc4400" stopOpacity={0.7} />
              </linearGradient>

              <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#00ff88" stopOpacity={1} />
                <stop offset="70%" stopColor="#00c853" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#008a36" stopOpacity={0.7} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="rgba(255, 255, 255, 0.06)"
              strokeDasharray="0"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              axisLine={{ stroke: "rgba(255, 255, 255, 0.12)" }}
              tickLine={false}
              tick={{ fill: "#c5cdd8", fontSize: 13, fontWeight: 500 }}
              dy={12}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              domain={[0, 50]}
              ticks={[0, 10, 20, 30, 40, 50]}
              tick={{ fill: "#7a8494", fontSize: 12, fontWeight: 500 }}
              dx={-5}
            />

            <Tooltip
              cursor={{ fill: "rgba(255, 255, 255, 0.04)" }}
              wrapperStyle={{
                backgroundColor: "transparent",
                border: "none",
                boxShadow: "none",
                padding: 0,
                outline: "none",
              }}
              contentStyle={{
                backgroundColor: "transparent",
                border: "none",
                boxShadow: "none",
                padding: 0,
              }}
              itemStyle={{
                padding: 0,
                margin: 0,
              }}
              content={({ payload }) => {
                if (!payload || !payload.length) return null;
                return (
                  <ChartsTooltip
                    name={payload[0].payload.name}
                    value={payload[0].payload.value}
                  />
                );
              }}
            />

            <Bar dataKey="value" maxBarSize={68} radius={[8, 8, 2, 2]}>
              <LabelList
                dataKey="value"
                position="top"
                fill="#ffffff"
                fontSize={15}
                fontWeight="700"
                offset={10}
              />
              {chartData.map((_, index) => {
                const isAmber = index % 2 === 0;
                return (
                  <Cell
                    key={`bar-${index}`}
                    fill={
                      isAmber ? "url(#amberGradient)" : "url(#emeraldGradient)"
                    }
                    className={`${styles.barItem} ${
                      isAmber ? styles.amberGlow : styles.emeraldGlow
                    }`}
                  />
                );
              })}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.bottomCornerTrim}></div>
    </div>
  );
}

export default Charts;
