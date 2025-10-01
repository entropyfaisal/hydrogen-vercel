"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  ActivePaginationIcon,
  EntropyLogo,
  InactivePaginationIcon,
} from "./ui/icons";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";
import { TabsContent } from "@radix-ui/react-tabs";
import { Button } from "./ui/button";
import { WelcomeStepOne, WelcomeStepTwo } from "./tabs/welcome-dialog-tabs";

export const WelcomeDialog = () => {
  const [value, setValue] = useState<"first" | "second">("first");

  return (
    <Dialog defaultOpen={true}>
      <DialogContent className="px-10 py-5">
        <DialogHeader>
          <DialogTitle className="flex gap-1.5 items-center font-medium">
            Welcome to <EntropyLogo className="h-4" />
          </DialogTitle>
        </DialogHeader>
        <Tabs value={value} defaultValue="first" className="mt-3 outline-0">
          <TabsContent value="first" className="outline-0">
            <WelcomeStepOne setValue={setValue} />
          </TabsContent>
          <TabsContent value="second" className="outline-0">
            <WelcomeStepTwo setValue={setValue} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};
