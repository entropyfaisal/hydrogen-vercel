import { ZoomInIcon, ZoomOutIcon } from "@/components/ui/icons";
import React from "react";

export const ZoomButton = ({
  currentValue,
  setValue,
}: {
  currentValue: number;
  setValue: React.Dispatch<React.SetStateAction<number>>;
}) => {
  const handleZoomIn = () => {
    if (currentValue < 200) {
      setValue(currentValue + 10);
    }
  };
  const handleZoomOut = () => {
    if (currentValue > 10) {
      setValue(currentValue - 10);
    }
  };

  return (
    <div className="border rounded-radius-md flex justify-between items-center ">
      <ZoomOutIcon
        onClick={handleZoomOut}
        className="w-4 h-4 mx-2 cursor-pointer"
      />{" "}
      <span className="py-2 px-6">{currentValue}%</span>
      <ZoomInIcon
        onClick={handleZoomIn}
        className="w-4 h-4 mx-2 cursor-pointer"
      />
    </div>
  );
};
