import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRightIcon, UserIcon } from "@/components/ui/icons";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import React from "react";

export const ChatbotCardSkeleton = () => {
  return (
    <Card className="shadow-none h-56 relative">
      <CardHeader>
        <CardTitle className="flex items-center w-full justify-between text-xl font-medium">
          <span className="flex gap-4 items-center">
            <Skeleton className="w-6 h-6 rounded-full" />
            <Skeleton className="w-20 h-4 rounded-xl" />
          </span>

          <Skeleton className="h-4 w-16 rounded-xl" />
        </CardTitle>

        <CardContent className="p-0 py-4">
          <CardDescription className="text-md font-normal line-clamp-3 text-ellipsis">
            <Skeleton className="w-full h-4" />
            <Skeleton className="w-full h-4 mt-2" />
            <Skeleton className="w-3/4 h-4 mt-2" />
          </CardDescription>
        </CardContent>

        <CardFooter className="flex justify-between p-0 absolute bottom-8 right-8 left-8">
          <div className="flex items-center gap-1 font-normal text-text-sub-text-light text-sm">
            <UserIcon className="w-[18px] h-[18px]" />
            <Skeleton className="h-3 w-32 rounded-full ml-2" />
          </div>

          <div className="flex items-center text-xs gap-1  hover:underline">
            <Skeleton className="h-3 w-12" />
            <ChevronRightIcon className="w-4 h-4" />
          </div>
        </CardFooter>
      </CardHeader>
    </Card>
  );
};
