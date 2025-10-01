import React from "react";
import { FileItem } from "@/lib/files";
import FileGridCard from "@/app/(dashboard)/insights/_components/file-grid-card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import docImage from "../../../../../public/document.png";

export const FilesGridView = ({ files }: { files: FileItem[] }) => {
  return (
    <div className=" @container">
      <div className="grid @md:grid-cols-2 @[860px]:grid-cols-3 @[1400px]:grid-cols-5 gap-5">
        {files.map((file) => (
          <FileGridCard file={file}>
            <FileGridCard.Header>
              <div className="flex justify-between">
                <h2>{file.name}</h2>
                {file.useCase ? (
                  <Badge variant={"status_green"}>used</Badge>
                ) : (
                  <Badge variant={"status_red"}>unused</Badge>
                )}
              </div>
              <Image
                alt="document"
                src={docImage}
                style={{ width: "100%", maxHeight: "203px" }}
                className="mt-2"
              />
            </FileGridCard.Header>
            <FileGridCard.Body>
              <p className="line-clamp-3 text-ellipsis text-md text-text-sub-text">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Distinctio iusto labore aut a magni iure pariatur ea?
                Doloremque, culpa voluptates ipsum iusto iure ullam vitae
                consequuntur deleniti, et, iste libero. Lorem ipsum dolor sit
                amet consectetur, adipisicing elit. Esse, magni voluptas? Saepe
                iure aperiam unde perspiciatis id pariatur magnam
                necessitatibus. Sunt temporibus, rerum eos id excepturi cum
                dolorem odit nulla.
              </p>
              <FileGridCard.Badges>
                <Badge variant={"status_green"}>AI Agent</Badge>
              </FileGridCard.Badges>
              <FileGridCard.Footer email={file.createdBy} />
            </FileGridCard.Body>
          </FileGridCard>
        ))}
      </div>
    </div>
  );
};
