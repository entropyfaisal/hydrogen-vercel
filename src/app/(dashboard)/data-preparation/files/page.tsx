"use client";
import React, { useState } from "react";
import { DataPreparationHeader } from "../_components/data-preparation-header";
import { TabTitle } from "@/components/ui/typography";
import { FilesEmpty } from "./_components/layout/files-empty";

export default function DataPreparationFilesTab() {
  const [empty, setEmpty] = useState<boolean>(true);
  return (
    <div>
      <DataPreparationHeader />
      <div className="mt-8 w-full">
        <TabTitle>Files details</TabTitle>

        {empty ? (
          <div className="relative w-full min-h-[500px]">
            <FilesEmpty />
          </div>
        ) : (
          <div>s</div>
        )}
      </div>
    </div>
  );
}
