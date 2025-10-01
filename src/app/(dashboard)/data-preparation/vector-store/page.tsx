"use client";

import { TabMenu } from "@/components/shared/layout/tab-menu";
import { FileIcon, VectorStoreIcon } from "@/components/ui/icons";
import { menuItem } from "@/lib/types";
import React, { useState } from "react";
import { DataPreparationHeader } from "../_components/data-preparation-header";
import { VectorStoreEmpty } from "./_components/layout/vector-store-emtpy";
import { TabTitle } from "@/components/ui/typography";
import { VectorStoreCard } from "./_components/ui/vector-store-card";
import TabHeader from "@/components/tabs/tabs-header";
import { SearchInput } from "@/components/ui/search-input";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";

export default function DataPreparationVectorStore() {
  const [empty, setEmpty] = useState<boolean>(false);

  return (
    <>
      <DataPreparationHeader />
      <div className="mt-8 w-full ">
        <TabTitle>Vector store details</TabTitle>
        <TabHeader>
          <TabHeader.SectionLeft className="flex flex-col gap-6">
            <SearchInput />
          </TabHeader.SectionLeft>
          <TabHeader.SectionRight className="flex flex-col gap-2 justify-end h-full">
            <div className="ml-auto">
              <FilterButton>Filter</FilterButton>
            </div>
            <div className="flex flex-wrap gap-2">
              <FilterTag>OpenAI</FilterTag>
              <FilterTag>Anthropik</FilterTag> <FilterTag>OpenAI</FilterTag>
            </div>
          </TabHeader.SectionRight>
        </TabHeader>
        {empty ? (
          <div className="relative w-full min-h-[500px]">
            <VectorStoreEmpty />
          </div>
        ) : (
          <div className="@container">
            <div className="grid grid-cols-3">
              <VectorStoreCard title="Vector Vault" />
            </div>
          </div>
        )}
      </div>
    </>
  );
}
