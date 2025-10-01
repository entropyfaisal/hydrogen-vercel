"use client";
import React from "react";
import { ChartContainer } from "../ui/chart";
import { Area, AreaChart, Label, XAxis, YAxis } from "recharts";
import { CustomDot } from "./dot";

interface AreaConfig {
  dataKey: string;
  color?: string;
  gradientStart?: string;
  gradientEnd?: string;
  fillOpacity?: string;
  showDots?: boolean;
  gradientId?: string;
  stackId?: string;
}

interface ReusableAreaChartProps {
  data?: any[];
  areas?: AreaConfig[];
  xDataKey?: string;
  yLabel?: string;
  yDomain?: [number, number];
  borderColor?: string;
  className?: string;
  chartConfig?: any;
}

export const AreaChartCustom: React.FC<ReusableAreaChartProps> = ({
  data = [],
  areas = [],
  xDataKey = "month",
  yLabel = "Seconds",
  yDomain = [0, 100],
  borderColor = "var(--borders-sub-light)",
  className = "h-44 w-full mt-6",
  chartConfig = {},
}) => {
  const defaultAreas =
    areas.length > 0
      ? areas
      : [
          {
            dataKey: "resourcesUsed",
            color: "var(--primary-green-normal)",
            gradientStart: "var(--primary-green-normal)",
            gradientEnd: "white",
            fillOpacity: "20%",
            showDots: true,
            gradientId: "areaGradient",
          },
        ];
  return (
    <ChartContainer config={chartConfig} className="h-44 w-full mt-6">
      <AreaChart data={data}>
        <defs>
          {defaultAreas.map((area, index) => (
            <linearGradient
              key={area.gradientId || `gradient-${index}`}
              id={area.gradientId || `gradient-${index}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={area.gradientStart}
                stopOpacity={1}
              />
              <stop
                offset="100%"
                stopColor={area.gradientEnd}
                stopOpacity={1}
              />
            </linearGradient>
          ))}
        </defs>
        <XAxis
          stroke="var(--borders-sub-light)"
          dataKey={"month"}
          tickLine={false}
        />
        <YAxis
          domain={[0, 100]}
          type="number"
          padding={{ top: 30 }}
          tickLine={false}
          stroke="var(--borders-sub-light)"
        >
          <Label position={"top"} offset={-10} className="font-medium">
            {yLabel}
          </Label>
        </YAxis>
        {defaultAreas.map((area, index) => (
          <Area
            key={area.dataKey}
            type="linear"
            stroke={area.color}
            dataKey={area.dataKey}
            fill={`url(#${area.gradientId || `gradient-${index}`})`}
            fillOpacity={area.fillOpacity || "20%"}
            dot={area.showDots ? <CustomDot /> : false}
          />
        ))}
      </AreaChart>
    </ChartContainer>
  );
};
