import React from "react";
import { Button } from "./button";
import { ChartTitle } from "./typography";
import Link from "next/link";

export const StatisticCard = ({
  href,
  title,
  className,
  children,
}: {
  href: string;
  title: string;
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={`"w-full p-5 border-borders-sub-light border rounded-xl " ${className}`}
    >
      <div className="flex justify-between items-center">
        <ChartTitle>{title}</ChartTitle>
        <Link href={href}>
          <Button
            variant={"primary_outline"}
            className="text-xs rounded-radius-md h-6"
          >
            Details
          </Button>
        </Link>
      </div>
      {children}
    </div>
  );
};
