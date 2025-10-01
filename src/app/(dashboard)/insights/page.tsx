"use client";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { InsightsChatbotTab } from "@/components/tabs/insights/chatbot";
import InsightsFilesTab from "@/components/tabs/insights/files";
import { InsightsGeneralStatisticsTab } from "@/components/tabs/insights/general-statistics";
import {
  AnalyticIcon,
  ChatbotIcon,
  CodeIcon,
  DocumentsIcon,
  FileIcon,
} from "@/components/ui/icons";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { SubTitle, Title } from "@/components/ui/typography";
import { useRouter, useSearchParams } from "next/navigation";

import { title } from "process";
import React, { useState } from "react";

function Insights() {
  const tabMenu = [
    { item: "general", icon: DocumentsIcon, title: "General statistics" },
    { item: "technical", icon: CodeIcon, title: "Technical resources" },
    { item: "chatbot", icon: ChatbotIcon, title: "Chatbot" },
    { item: "visits", icon: AnalyticIcon, title: "Visits" },
    { item: "files", icon: FileIcon, title: "Files" },
  ];
  const router = useRouter();
  const searchParams = useSearchParams();

  const tab = searchParams.get("tab");

  const [activeTab, setActiveTab] = useState<string>(tab || "general");
  return (
    <>
      <div className="gap-4 grid text-start ">
        <Title>Insights</Title>
        <SubTitle>
          Handle various analyses in the system and compare all systems and
          their keys in sync with Riyadh time, Saudi Arabia.
        </SubTitle>
      </div>
      <Separator className="mt-4" orientation="horizontal" />

      <div className="flex flex-row mt-8">
        {tabMenu.map((item, index) => (
          <div
            className={`flex gap-2 items-center p-5 cursor-pointer ${
              activeTab === item.item &&
              "text-primary-green-normal  border-primary-green-normal border-b-2"
            }`}
            onClick={() => {
              setActiveTab(item.item);
              router.push(`/insights?tab=${item.item}`);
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

      <Tabs defaultValue="general" value={activeTab}>
        <TabsContent value="general">
          <InsightsGeneralStatisticsTab />
        </TabsContent>
        <TabsContent value="chatbot">
          <InsightsChatbotTab />
        </TabsContent>

        <TabsContent value="files">
          <InsightsFilesTab />
        </TabsContent>
      </Tabs>
    </>
  );
}

export default Insights;
