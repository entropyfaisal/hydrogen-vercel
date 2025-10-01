"use client";
import { menuItem } from "@/lib/types";
import { usePathname, useRouter } from "next/navigation";
import path from "path";
import React from "react";

export const TabMenu = ({
  tabMenu,
  currentUrl,
}: {
  tabMenu: menuItem[];
  currentUrl: string;
}) => {
  const router = useRouter();
  const pathname = usePathname();

  const pathNameArray = pathname.split("/");
  const activeTab = pathNameArray[pathNameArray.length - 1];

  return (
    <div className="">
      <div className="flex flex-row mt-8">
        {tabMenu.map((item, index) => (
          <div
            className={`flex gap-2 items-center p-5 cursor-pointer ${
              activeTab === item.item &&
              "text-primary-green-normal  border-primary-green-normal border-b-2"
            }`}
            onClick={() => {
              router.push(`/${currentUrl}/${item.item}`);
            }}
          >
            <item.icon
              color={activeTab === item.item ? "#478547" : "#171717"}
              className="w-5 "
            />
            {item.title}
          </div>
        ))}
      </div>
    </div>
  );
};
