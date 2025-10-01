import React from "react";
import { Input } from "./input";
import { SearchIcon } from "./icons";

export const SearchInput = ({ className }: { className?: string }) => {
  return (
    <>
      <div className="relative">
        <Input
          placeholder="Search..."
          className={`h-8 rounded-radius-md pl-8 shadow-none ${className}`}
        />
        <SearchIcon className="absolute top-1/2 -translate-y-1/2 left-2 h-4 w-4" />
      </div>
    </>
  );
};
