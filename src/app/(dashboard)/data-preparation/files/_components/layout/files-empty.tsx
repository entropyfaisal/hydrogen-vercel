"use client";
import { Button } from "@/components/ui/button";
import { FilesEmptyIcon } from "@/components/ui/icons";
import { TabTitle } from "@/components/ui/typography";
import { PlusIcon } from "lucide-react";
import React, { useState } from "react";
import { UploadFile } from "../upload-file";

export const FilesEmpty = () => {
  const [openUpload, setOpenUpload] = useState<boolean>(false);

  return (
    <div className="top-1/2 -translate-y-1/2 absolute translate-x-1/2 right-1/2">
      <div className="flex flex-col gap-4 items-center">
        <FilesEmptyIcon className="w-64" />
        <div className="flex flex-col gap-1.5 text-center">
          {" "}
          <TabTitle>There are no files here!</TabTitle>{" "}
          <p className="text-sm text-text-sub-text-dark-2">
            Please upload a new file to get started!
          </p>
        </div>
        <Button
          onClick={() => {
            setOpenUpload(!openUpload);
          }}
          variant={"primary"}
        >
          Upload file <PlusIcon className="w-[18px] h-[18px]" color="#fff" />
        </Button>
      </div>
      <UploadFile open={openUpload} setOpen={setOpenUpload} />
    </div>
  );
};
