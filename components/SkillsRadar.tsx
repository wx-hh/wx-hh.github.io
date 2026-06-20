"use client";

import ReactECharts from "echarts-for-react";
import { radarData } from "@/data/resume";

export default function SkillsRadar() {
  const option = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      backgroundColor: "#1c1917",
      borderColor: "#f59e0b",
      borderWidth: 1,
      textStyle: { color: "#fafaf9" },
    },
    radar: {
      indicator: radarData.map((d) => ({ name: d.skill, max: 100 })),
      shape: "polygon",
      splitNumber: 5,
      axisName: {
        color: "#a8a29e",
        fontSize: 12,
        fontFamily: "Manrope",
      },
      splitLine: {
        lineStyle: {
          color: "rgba(245, 158, 11, 0.15)",
        },
      },
      splitArea: {
        show: false,
      },
      axisLine: {
        lineStyle: {
          color: "rgba(245, 158, 11, 0.2)",
        },
      },
    },
    series: [
      {
        type: "radar",
        data: [
          {
            value: radarData.map((d) => d.value),
            name: "技能熟练度",
            symbolSize: 6,
            lineStyle: {
              color: "#f59e0b",
              width: 2,
            },
            itemStyle: {
              color: "#f59e0b",
            },
            areaStyle: {
              color: "rgba(245, 158, 11, 0.25)",
            },
          },
        ],
      },
    ],
  };

  return (
    <ReactECharts
      option={option}
      style={{ height: "100%", width: "100%", minHeight: "450px" }}
      opts={{ renderer: "canvas" }}
    />
  );
}