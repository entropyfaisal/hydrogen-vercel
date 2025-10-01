import React from "react";
import { Button } from "../../ui/button";
import { FilterIcon } from "../../ui/icons";

export const FilterButton = ({ children }: { children?: React.ReactNode }) => {
  return (
    <Button
      variant={"white"}
      className="bg-white border-border-sub-light border text-md font-normal "
    >
      Filter <FilterIcon className="w-5" />
    </Button>
  );
};
