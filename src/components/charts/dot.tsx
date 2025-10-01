import React from "react";

import { DotProps } from "recharts";

interface CustomDotProps extends DotProps {
  // Add any custom props you might need
  specialCondition?: boolean;
}

export const CustomDot: React.FC<CustomDotProps> = (props) => {
  const { cx, cy, payload, dataKey, specialCondition } = props;

  if (cx === undefined || cy === undefined) {
    return null; // Don't render if coordinates are missing
  }
  return (
    <svg x={cx - 5} y={cy - 5} width={10} height={10}>
      <circle
        cx={5}
        cy={5}
        r={4}
        fill="white"
        stroke="var(--primary-green-normal)"
        strokeWidth={2}
      />
    </svg>
  );
};
