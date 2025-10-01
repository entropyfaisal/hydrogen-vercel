import { CustomDot } from "@/components/charts/dot";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { ChartTitle, TabTitle } from "@/components/ui/typography";
import React from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Label,
  Line,
  LineChart,
  XAxis,
  YAxis,
} from "recharts";
import TabHeader from "../tabs-header";
import { AreaChartCustom } from "@/components/charts/area-chart";
import { BarChartCustom } from "@/components/charts/bar-chart";

export const InsightsGeneralStatisticsTab = () => {
  const chartData = [
    { month: "January", resourcesUsed: 65 },
    { month: "February", resourcesUsed: 72 },
    { month: "March", resourcesUsed: 68 },
    { month: "April", resourcesUsed: 74 },
    { month: "May", resourcesUsed: 80 },
    { month: "June", resourcesUsed: 77 },
    { month: "July", resourcesUsed: 85 },
    { month: "August", resourcesUsed: 82 },
    { month: "September", resourcesUsed: 88 },
    { month: "October", resourcesUsed: 91 },
    { month: "November", resourcesUsed: 95 },
    { month: "December", resourcesUsed: 98 },
  ];

  return (
    <>
      <div className="mt-8">
        <div className="flex w-full justify-between">
          <div>
            <TabTitle>General resource details</TabTitle>
          </div>
          <div className="flex flex-col gap-2">
            <FilterButton />
            <FilterTag>Resource</FilterTag>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="w-full p-5 border-borders-sub-light border rounded-xl">
          <div className="flex justify-between items-center">
            <ChartTitle>Statistics</ChartTitle>
            <Button
              variant={"primary_outline"}
              className="text-xs rounded-radius-md h-6"
            >
              Details
            </Button>
          </div>
          <BarChartCustom
            data={chartData}
            bars={[
              {
                dataKey: "resourcesUsed",
                barSize: 28,
                fill: "var(--primary-green-normal)",
                fillOpacity: "50%",
              },
            ]}
          />
        </div>
      </div>

      <div className="mt-8">
        <div className="w-full p-5 border-borders-sub-light border rounded-xl">
          <div className="flex justify-between items-center">
            <ChartTitle>Statistics</ChartTitle>
            <Button
              variant={"primary_outline"}
              className="text-xs rounded-radius-md h-6"
            >
              Details
            </Button>
          </div>

          <AreaChartCustom
            data={chartData}
            areas={[
              {
                dataKey: "resourcesUsed",
                showDots: true,
                gradientStart: "var(--primary-green-normal)",
                color: "var(--primary-green-normal)",
                gradientEnd: "white",
              },
            ]}
          />
        </div>
      </div>
    </>
  );
};
