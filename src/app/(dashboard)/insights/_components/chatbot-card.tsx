import {
  chatbotBadgeLabel,
  chatbotBadgeVariant,
  ChatbotItem,
} from "@/lib/chatbots";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRightIcon, UserIcon } from "@/components/ui/icons";
import Link from "next/link";
import React from "react";

export const ChatbotCard = ({ chatbot }: { chatbot: ChatbotItem }) => {
  return (
    <Card className="shadow-none h-56 relative">
      <CardHeader>
        <CardTitle className="flex items-center w-full justify-between text-xl font-medium">
          <span className="flex gap-4 items-center">
            <chatbot.icon className="w-6 h-6" />
            {chatbot.name}
          </span>

          <Badge
            variant={chatbotBadgeVariant[chatbot.role]}
            className="font-normal"
          >
            {chatbotBadgeLabel[chatbot.role]}
          </Badge>
        </CardTitle>

        <CardContent className="p-0 py-4">
          <CardDescription className="text-md font-normal line-clamp-3 text-ellipsis">
            {chatbot.description}
          </CardDescription>
        </CardContent>

        <CardFooter className="flex justify-between p-0 absolute bottom-8 right-8 left-8">
          <div className="flex items-center gap-1 font-normal text-text-sub-text-light text-sm">
            <UserIcon className="w-[18px] h-[18px]" /> <p>{chatbot.email}</p>
          </div>
          <Link href={`/insights/chatbot/${chatbot.id}`}>
            <div className="flex items-center text-xs gap-1 cursor-pointer hover:underline">
              <p>Details</p>
              <ChevronRightIcon className="w-4 h-4" />
            </div>
          </Link>
        </CardFooter>
      </CardHeader>
    </Card>
  );
};
