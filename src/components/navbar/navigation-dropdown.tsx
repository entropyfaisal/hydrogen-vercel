import React from "react";
import { DropdownMenu } from "../ui/dropdown-menu";
import { DropdownMenuTrigger } from "@radix-ui/react-dropdown-menu";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { ChevronDownIcon } from "../ui/icons";

export const NavDropdown = () => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <div className="flex items-center cursor-pointer gap-2">
          <Avatar>
            <AvatarFallback>FA</AvatarFallback>
          </Avatar>
          <ChevronDownIcon />
        </div>
      </DropdownMenuTrigger>
    </DropdownMenu>
  );
};
