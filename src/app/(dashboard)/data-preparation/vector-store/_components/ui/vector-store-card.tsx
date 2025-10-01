import { Badge } from "@/components/ui/badge";
import { VectorStoreIcon } from "@/components/ui/icons";
import React from "react";

export const VectorStoreCard = ({
  title,
  description,
  badges,
}: {
  title: string;
  description: string;
  badges: string[];
}) => {
  return (
    <div className="p-8 border border-borders-sub-light rounded-radius-md">
      <div className="grid gap-4">
        <div className="flex items-center gap-4">
          <VectorStoreIcon className="w-8 h-8" />{" "}
          <h2 className="font-size-xl font-medium">{title}</h2>
        </div>

        <div>
          <p className="font-size-md font-normal text-text-sub-text">
            VectorVault are used to store and retrieve information in a way that
            relies on representing data as vectors.
          </p>
        </div>

        <div className="flex gap-1">
          <Badge className="font-size-xs font-medium" variant={"status_green"}>
            Ai agent
          </Badge>
          <Badge className="font-size-xs font-medium" variant={"blue"}>
            Ai agent
          </Badge>
        </div>
      </div>
    </div>
  );
};
