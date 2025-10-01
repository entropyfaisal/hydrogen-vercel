import React from "react";
import { DialogFooter } from "../ui/dialog";
import { ActivePaginationIcon, InactivePaginationIcon } from "../ui/icons";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";

interface types {
  setValue: React.Dispatch<React.SetStateAction<"first" | "second">>;
}

export const WelcomeStepOne = ({ setValue }: types) => {
  return (
    <>
      <div>
        <div className="w-full h-80 bg-yellow-300"></div>

        <div className="mt-6">
          <h1 className="text-2xl font-medium">What is Hydrogen?</h1>
          <p className="mt-3 text-md text-text-sub-text">
            It is a platform specializing in artificial intelligence, aiming to
            provide innovative solutions that help companies improve their
            operations and increase efficiency. The platform provides advanced
            tools for data analysis.
          </p>
        </div>
      </div>

      <DialogFooter className="mt-8">
        <div className="w-full flex items-center">
          <div className="flex items-center mx-auto gap-2">
            <ActivePaginationIcon />
            <InactivePaginationIcon />
          </div>

          <Button
            onClick={() => {
              setValue("second");
            }}
            className=""
            variant={"primary"}
          >
            Next
          </Button>
        </div>
      </DialogFooter>
    </>
  );
};

export const WelcomeStepTwo = ({ setValue }: types) => {
  return (
    <>
      <div>
        <form>
          <div className="grid items-center w-full gap-2">
            <Label className="font-normal">
              <span className="text-red-600">*</span> Workspace name
            </Label>
            <Input type="text" placeholder="Enter workspace name" />
          </div>

          <div className="grid items-center w-full gap-2 mt-3">
            <Label className="font-normal">Invite your colleagues</Label>
          </div>
        </form>

        <DialogFooter className="mt-8">
          <div className="w-full flex items-center">
            <Button
              onClick={() => {
                setValue("first");
              }}
              variant={"link"}
            >
              Go back
            </Button>
            <div className="flex items-center mx-auto gap-2">
              <InactivePaginationIcon />

              <ActivePaginationIcon />
            </div>

            <Button
              onClick={() => {
                setValue("second");
              }}
              className=""
              variant={"primary"}
            >
              Done
            </Button>
          </div>
        </DialogFooter>
      </div>
    </>
  );
};
