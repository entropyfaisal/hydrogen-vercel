import React from "react";
import { NavigationMenu } from "../ui/navigation-menu";
import { SearchInput } from "../ui/search-input";
import { BellIcon, QuestionIcon } from "../ui/icons";
import { Separator } from "../ui/separator";
import { NavDropdown } from "./navigation-dropdown";

export const NavMenu = () => {
  return (
    <nav className="w-full flex justify-end border-b top-0 z-10 px-8 py-4 ">
      <div className="flex items-center gap-4">
        <SearchInput />
        <div className="border h-8 w-8 rounded-radius-md flex items-center justify-center cursor-pointer hover:bg-zinc-100">
          <BellIcon className="w-4 h-4 " />
        </div>
        <div className="border h-8 w-8 rounded-radius-md flex items-center justify-center cursor-pointer hover:bg-zinc-100">
          <QuestionIcon className="w-4 h-4 " />
        </div>
        <Separator orientation="vertical" />
        <NavDropdown />
      </div>
    </nav>
  );
};
