import React, { SetStateAction } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { InputWrapper } from "@/components/shared/ui/input-wrapper";

export const CreateVectorStore = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<SetStateAction<boolean>>;
}) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            Create vector store
          </DialogTitle>
          <DialogDescription>
            Create your own vector store now.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name-1" className="flex gap-1">
              <span className="text-red-700">*</span>Name
            </Label>
            <Input
              id="name-1"
              name="name"
              placeholder="Enter the name of the vector store"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="username-1" className="flex gap-1">
              <span className="text-red-700">*</span>Description
            </Label>
            <Input
              id="username-1"
              name="username"
              placeholder="Enter description"
            />
          </div>
          <InputWrapper>
            <Label>Tags</Label>
          </InputWrapper>
        </div>
        <DialogFooter>
          <Button variant={"primary"} type="submit">
            Create
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
