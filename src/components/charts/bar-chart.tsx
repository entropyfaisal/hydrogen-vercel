"use client";
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Label } from "recharts";
import { ChartContainer } from "../ui/chart";

interface BarConfig {
  dataKey: string;
  fill?: string;
  fillOpacity?: string;
  barSize?: number;
  stackId?: string;
  name?: string;
}

interface ReusableBarChartProps {
  data?: any[];
  bars?: BarConfig[];
  xDataKey?: string;
  yLabel?: string;
  yDomain?: [number, number];
  borderColor?: string;
  className?: string;
  chartConfig?: any;
  accessibilityLayer?: boolean;
}

export const BarChartCustom: React.FC<ReusableBarChartProps> = ({
  data = [],
  bars = [],
  xDataKey = "month",
  yLabel = "Seconds",
  yDomain = [0, 100],
  borderColor = "var(--borders-sub-light)",
  className = "h-44 w-full mt-6",
  chartConfig = {},
  accessibilityLayer = true,
}) => {
  // Default single bar configuration for backward compatibility
  const defaultBars: BarConfig[] =
    bars.length > 0
      ? bars
      : [
          {
            dataKey: "resourcesUsed",
            fill: "var(--primary-green-normal)",
            fillOpacity: "50%",
            barSize: 38,
          },
        ];

  return (
    <ChartContainer config={chartConfig} className={className}>
      <BarChart accessibilityLayer={accessibilityLayer} data={data}>
        <XAxis stroke={borderColor} dataKey={xDataKey} tickLine={false} />
        <YAxis
          domain={yDomain}
          type="number"
          padding={{ top: 30 }}
          tickLine={false}
          stroke={borderColor}
        >
          <Label position="top" offset={-10} className="font-medium">
            {yLabel}
          </Label>
        </YAxis>
        {defaultBars.map((bar, index) => (
          <Bar
            key={bar.dataKey}
            dataKey={bar.dataKey}
            fill={bar.fill}
            fillOpacity={bar.fillOpacity}
            barSize={bar.barSize}
            stackId={bar.stackId}
            name={bar.name}
          />
        ))}
      </BarChart>
    </ChartContainer>
  );
};
