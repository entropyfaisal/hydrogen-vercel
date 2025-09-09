import React from "react";
import { Input } from "./input";
import { SearchIcon } from "./icons";

export const SearchInput = ({ ...props }) => {
  return (
    <>
      <div className="relative">
        <Input
          placeholder="Search..."
          className="h-8 relative rounded-radius-md pl-8 shadow-none"
        />
        <SearchIcon className="absolute top-2 left-2 h-4 w-4" />
      </div>
    </>
  );
};
