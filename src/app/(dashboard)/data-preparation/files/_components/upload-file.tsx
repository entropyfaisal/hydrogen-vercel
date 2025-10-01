"use client";
import React, { SetStateAction, useCallback, useState } from "react";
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
import {
  DocumentIcon,
  FileIcon,
  TrashIcon,
  UploadIcon,
} from "@/components/ui/icons";
import Dropzone, { useDropzone } from "react-dropzone";
import { FileUploadedCard } from "./ui/file-uploaded-card";

export const UploadFile = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<SetStateAction<boolean>>;
}) => {
  const [files, setFiles] = useState<File[]>([]);

  const calculateFileSize = (files: File[]): number => {
    const totalSize: number = files.reduce((acc, file) => acc + file.size, 0);
    return totalSize;
  };

  const removeFile = (fileToRemove: File) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file !== fileToRemove));
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    console.log(acceptedFiles);

    if (acceptedFiles.length !== 0) {
      setFiles((prevFiles) => {
        const updatedArray = [...prevFiles, ...acceptedFiles];
        console.log("total size: " + calculateFileSize(updatedArray));
        return updatedArray;
      });
    }
  }, []);

  console.log(files);

  const MAXIMUM_UPLOAD_SIZE = 5000000;

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="">
          <DialogTitle className="text-xl font-semibold">
            Upload file
          </DialogTitle>
        </DialogHeader>
        <Dropzone onDrop={onDrop} maxSize={MAXIMUM_UPLOAD_SIZE}>
          {({ getRootProps, getInputProps }) => (
            <div
              {...getRootProps()}
              className="grid bg-backgrounds-sub-light cursor-pointer border-dashed border border-borders-heavy-border-light p-8 rounded-radius-md"
            >
              <input {...getInputProps()} />
              <div className="flex flex-col gap-4">
                <div className="p-3 rounded-full bg-backgrounds-main-light w-12 h-12 mx-auto">
                  <UploadIcon className="w-6 h-6" />
                </div>
                <div className="grid gap-1 text-center">
                  <h1 className="font-size-md text-text-main-text font-medium">
                    Choose a file or drag & drop it here
                  </h1>
                  <p className="text-text-sub-text font-size-xs font-normal">
                    JPEG, PNG, PDF, and MP4 formats, up to 5MB
                  </p>
                </div>
              </div>
              <div className="mt-6 mx-auto">
                <Button
                  variant={"outline"}
                  className="border-borders-sub-light"
                >
                  Browse Files
                </Button>
              </div>
            </div>
          )}
        </Dropzone>
        <div className="w-full max-h-[204px] overflow-y-scroll">
          {files.map((file, index) => (
            <FileUploadedCard
              key={index}
              title={file.name}
              size={file.size / 1000}
              onClickTrash={() => removeFile(file)}
            />
          ))}
        </div>
        <DialogFooter>
          <Button variant={"primary"} type="submit">
            Done
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
