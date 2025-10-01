import { TabTitle } from "@/components/ui/typography";
import React, { useState } from "react";
import TabHeader from "../tabs-header";
import { SearchInput } from "@/components/ui/search-input";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import { Button } from "@/components/ui/button";
import { FileGridIcon, FileListIcon } from "@/components/ui/icons";
import { Separator } from "@/components/ui/separator";
import { ZAxis } from "recharts";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { FilesTabularView } from "./files/tabular-view";
import { FilesGridView } from "./files/grid-view";
import { files } from "@/lib/files";

export default function InsightsFilesTab() {
  const [view, setView] = useState<"grid" | "tabular">("grid");

  return (
    <>
      <TabTitle>Files details</TabTitle>
      <TabHeader>
        <TabHeader.SectionLeft>
          <SearchInput />
        </TabHeader.SectionLeft>
        <TabHeader.SectionRight className="flex flex-col gap-2 justify-end h-full">
          <div className="ml-auto flex gap-2">
            <FilterButton>Filter</FilterButton>
            <div className="border rounded-lg cursor-pointer border-primary-green-dark-active flex items-center">
              <div
                onClick={() => {
                  setView("grid");
                }}
                className={`py-2 px-4 ${
                  view === "grid"
                    ? "bg-primary-green-subtle-background/15 rounded-l-lg"
                    : ""
                }`}
              >
                <FileGridIcon
                  className={`w-[18px] h-[18px]  `}
                  color={"var(--primary-green-normal)"}
                />
              </div>
              <Separator orientation="vertical" />
              <div
                onClick={() => {
                  setView("tabular");
                }}
                className={`py-2 px-4 ${
                  view === "tabular"
                    ? "bg-primary-green-subtle-background/15 rounded-r-lg"
                    : ""
                }`}
              >
                <FileListIcon
                  className="w-[18px] h-[18px]"
                  color={"var(--primary-green-normal)"}
                />
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterTag>Moroor</FilterTag>
            <FilterTag>Policies</FilterTag> <FilterTag>OpenAI</FilterTag>
          </div>
        </TabHeader.SectionRight>
      </TabHeader>
      <div className="mt-4">
        <Tabs defaultValue="grid" value={view}>
          <TabsContent value="tabular">
            <FilesTabularView files={files} />
          </TabsContent>
          <TabsContent value="grid">
            <FilesGridView files={files} />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
}
