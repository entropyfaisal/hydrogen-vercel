"use client";
import { TabHeader } from "@/components/shared/layout/tab-header";
import { TabMenu } from "@/components/shared/layout/tab-menu";
import { FileIcon, VectorStoreIcon } from "@/components/ui/icons";
import { menuItem } from "@/lib/types";
import React from "react";

export const DataPreparationHeader = () => {
  const tabMenu: menuItem[] = [
    { item: "vector-store", icon: VectorStoreIcon, title: "Vector Stores" },

    { item: "files", icon: FileIcon, title: "Files" },
  ];
  return (
    <div>
      <TabHeader
        title="Data Preparation"
        description="It stores and manages vectors used in search and recommendation operations and enables information retrieval."
      />
      <TabMenu currentUrl="data-preparation" tabMenu={tabMenu} />
    </div>
  );
};
