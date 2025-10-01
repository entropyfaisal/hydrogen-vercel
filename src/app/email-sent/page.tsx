import { Button } from "@/components/ui/button";
import { EmptyInboxIcon } from "@/components/ui/icons";
import React from "react";

export default function EmailSent() {
  return (
    <div className="grid gap-8">
      <EmptyInboxIcon className="mx-auto" />
      <div className="grid text-center gap-4">
        <h1 className="text-4xl font-medium">Email has been sent</h1>
        <p className="text-text-sub-text">
          Check your inbox, or if you haven’t found it check spam
        </p>
      </div>
      <Button variant={"primary"}>Back to login</Button>
    </div>
  );
}
