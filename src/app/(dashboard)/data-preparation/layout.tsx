import { FileIcon, VectorStoreIcon } from "@/components/ui/icons";
import { menuItem } from "@/lib/types";
import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  const tabMenu: menuItem[] = [
    { item: "vector-stores", icon: VectorStoreIcon, title: "Vector Stores" },

    { item: "files", icon: FileIcon, title: "Files" },
  ];
  return <div>{children}</div>;
}
