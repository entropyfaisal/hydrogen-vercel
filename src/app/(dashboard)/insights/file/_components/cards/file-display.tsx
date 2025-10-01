import { Badge } from "@/components/ui/badge";
import {
  CalendarIcon,
  EllipsisIcon,
  FileCheckIcon,
  FileIcon,
  FileSizeIcon,
  RewindIcon,
  UserIcon,
} from "@/components/ui/icons";
import { DisplayCardTitle } from "@/components/ui/typography";
import { FileItem, fileTypeLabels } from "@/lib/files";
import React from "react";
import { TagWrapper } from "../../../_components/tag-wrapper";

export const FileDisplayCard = ({ file }: { file: FileItem }) => {
  return (
    <div className="bg-backgrounds-medium p-10 rounded-radius-md flex gap-4 relative border border-borders-sub-light">
      <div className="flex w-full gap-4">
        <div className="flex items-start">
          <div className="bg-status-subtle-green/95 aspect-square p-5 rounded-full">
            <FileIcon className="w-9 h-9" color="var(--primary-green-normal)" />
          </div>
        </div>

        <div className="flex flex-col ">
          <div className="flex flex-col gap-2 pr-[10%]">
            <div className="flex items-center gap-6">
              <DisplayCardTitle>{file.name}</DisplayCardTitle>
            </div>
            <div>
              <p className="text-text-sub-text text-md line-clamp-3 text-ellipsis">
                {file.description} Lorem ipsum dolor sit amet consectetur
                adipisicing elit. Veritatis architecto vitae eveniet maiores.
                Quam pariatur animi illo eveniet assumenda eius voluptas est
                placeat laudantium, perferendis exercitationem atque odit omnis
                provident. Lorem ipsum dolor sit amet consectetur adipisicing
                elit. Magni eligendi est atque perspiciatis, modi iste ex harum
                fugit reiciendis iusto unde architecto nulla voluptatum
                molestias beatae fuga. Odit, aperiam fugit. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Dolorum eveniet
                temporibus magni debitis delectus quo quis illo necessitatibus,
                perspiciatis iste maxime at, maiores officiis culpa alias,
                nostrum adipisci ipsam. Possimus.
              </p>
            </div>
            <div className="text-text-sub-text flex gap-2">
              <Badge className="font-normal" variant={"status_green"}>
                Artificial Intelligence
              </Badge>
              <Badge className="font-normal" variant={"status_red"}>
                Sciences
              </Badge>
            </div>
          </div>
          <div className="@container">
            <div className="flex gap-3 flex-wrap items-center mt-6">
              <TagWrapper>
                <FileIcon className="w-4 h-4" />
                <span>{fileTypeLabels[file.type]}</span>
              </TagWrapper>
              <TagWrapper>
                <FileSizeIcon className="w-4 h-4" />
                <span>{file.size} MB</span>
              </TagWrapper>
              <TagWrapper>
                <FileCheckIcon className="w-4 h-4" />
                {file.useCase ? (
                  <Badge variant="status_green">used</Badge>
                ) : (
                  <Badge variant="status_red">not used</Badge>
                )}
              </TagWrapper>
              <TagWrapper>
                <UserIcon
                  className="w-4 h-4"
                  color="var(--icons-heavy-light)"
                />{" "}
                <span>{file.createdBy}</span>
              </TagWrapper>

              <TagWrapper>
                <CalendarIcon className="w-4 h-4" />
                <span>{file.uploadDate.slice(0, 10).replaceAll("-", "/")}</span>
              </TagWrapper>
              <TagWrapper>
                <RewindIcon className="w-4 h-4" />
                <span>
                  Last updated at:{" "}
                  {file.lastUpdated.slice(0, 10).replaceAll("-", "/")}
                </span>
              </TagWrapper>
            </div>
          </div>
        </div>
      </div>
      <EllipsisIcon className="w-4 h-4 top-1/2 absolute right-[72px]" />
    </div>
  );
};
