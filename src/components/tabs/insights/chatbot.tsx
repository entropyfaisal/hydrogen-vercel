import React, { useState } from "react";
import TabHeader from "../tabs-header";
import { TabTitle } from "@/components/ui/typography";
import { SearchInput } from "@/components/ui/search-input";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRightIcon,
  CardChatbotIcon,
  ChatbotIcon,
  ChevronRightIcon,
  UserIcon,
} from "@/components/ui/icons";
import { Badge } from "@/components/ui/badge";
import { ChatbotCard } from "@/app/(dashboard)/insights/_components/chatbot-card";
import { chatbots } from "../../../lib/chatbots";
import { ChatbotCardSkeleton } from "@/app/(dashboard)/insights/_components/chatbot-card-skeleton";

export const InsightsChatbotTab = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return (
    <>
      <div>
        <TabTitle>Chatbot details</TabTitle>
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
      </div>

      <div className="my-4">
        <div className="@container">
          <div className="grid @[600px]:grid-cols-2 @[950px]:grid-cols-3 gap-4">
            {!isLoading
              ? chatbots.map((chatbot) => (
                  <ChatbotCard chatbot={chatbot} key={chatbot.id} />
                ))
              : Array.from({ length: 6 }).map((_, index) => (
                  <ChatbotCardSkeleton />
                ))}
          </div>
        </div>
      </div>
    </>
  );
};
