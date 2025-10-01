import {
  chatbotBadgeLabel,
  chatbotBadgeVariant,
  ChatbotItem,
} from "@/lib/chatbots";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarIcon, UserIcon } from "@/components/ui/icons";
import { DisplayCardTitle } from "@/components/ui/typography";
import React from "react";

export const ChatbotDisplayCard = ({ chatbot }: { chatbot: ChatbotItem }) => {
  return (
    <div className="bg-backgrounds-medium p-10 rounded-radius-md flex gap-4">
      <div className="flex w-full gap-4">
        <div className="flex items-start">
          <div className="bg-status-subtle-green/95 aspect-square p-5 rounded-full">
            <chatbot.icon
              className="w-9 h-9"
              color="var(--primary-green-normal)"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-6">
            <DisplayCardTitle>{chatbot.name}</DisplayCardTitle>
            <Badge
              className="font-normal"
              variant={chatbotBadgeVariant[chatbot.role]}
            >
              {chatbotBadgeLabel[chatbot.role]}
            </Badge>
          </div>
          <div className="text-text-sub-text">
            <p>{chatbot.description}</p>
          </div>

          <div className="flex gap-3 items-center">
            <div className="flex gap-1 items-center">
              <UserIcon className="w-4 h-4" color="var(--icons-heavy-light)" />{" "}
              <span className="text-text-sub-text-light font-normal">
                {chatbot.email}
              </span>
            </div>

            <div className="flex gap-1 items-center">
              <p className="text-text-sub-text-light font-normal flex items-center gap-1">
                <CalendarIcon className="w-4 h-4" />
                {chatbot.createdAt
                  .toISOString()
                  .slice(0, 10)
                  .replace(/-/g, "/")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant={"primary"}
          className="rounded-radius-md  h-auto px-3 py-0.5"
        >
          Edit chatbot
        </Button>
      </div>
    </div>
  );
};
