import { DownloadIcon, FileIcon } from "@/components/ui/icons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import React from "react";
import { FileItem, fileTypeLabels } from "@/lib/files";
import Link from "next/link";

export const FilesTabularView = ({ files }: { files: FileItem[] }) => {
  return (
    <div className="border-2 border-borders-sub-light  rounded-radius-md">
      <Table className="">
        <TableHeader className="rounded-lg">
          <TableRow className="text-text-main-text bg-primary-green-dark-active text-center">
            <TableHead></TableHead>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Use case</TableHead>
            <TableHead>Upload date</TableHead>
            <TableHead>Created by</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {files.map((file) => (
            <>
              <TableRow>
                <TableCell width={50}>
                  <FileIcon
                    className="w-6 h-6 mx-auto"
                    color="var(--primary-green-normal)"
                  />
                </TableCell>
                <TableCell>#{file.id}</TableCell>
                <TableCell>{file.name}</TableCell>
                <TableCell>{fileTypeLabels[file.type]}</TableCell>
                <TableCell>{file.size} MB</TableCell>
                <TableCell>
                  {file.useCase ? (
                    <Link
                      href={"#"}
                      className="text-primary-green-normal underline"
                    >
                      used
                    </Link>
                  ) : (
                    <p className="text-status-red">unused</p>
                  )}
                </TableCell>
                <TableCell>{file.uploadDate}</TableCell>
                <TableCell>{file.createdBy}</TableCell>
                <TableCell>
                  <Link href={"#"}>
                    <DownloadIcon className="w-[18px] h-[18px]" />
                  </Link>
                </TableCell>
              </TableRow>
            </>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};
