import { DocumentIcon, TrashIcon } from "@/components/ui/icons";
import React from "react";

export const FileUploadedCard = ({
  title,
  size,
  onClickTrash,
}: {
  title: string;
  size: number;
  onClickTrash: () => void;
}) => {
  return (
    <div className="py-4 flex justify-between items-center w-full">
      <div className="flex gap-4 items-center">
        <DocumentIcon className="w-6 h-6" />
        <div className="grid ">
          <h2 className="font-size-xs text-primary-green-normal">{title}</h2>
          <p className="font-size-xs text-text-main-text">{size}KB</p>
        </div>
      </div>
      <TrashIcon
        onClick={onClickTrash}
        className="w-6 h-6 hover:rounded-full cursor-pointer"
      />
    </div>
  );
};
