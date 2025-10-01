"use client";
import React, { useEffect, useRef, useState } from "react";
import { FileDisplayCard } from "../_components/cards/file-display";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import Link from "next/link";
import { FileItem, getFileById } from "@/lib/files";
import { Button } from "@/components/ui/button";
import { DownloadIcon, ShareIcon } from "@/components/ui/icons";
import { SearchInput } from "@/components/ui/search-input";
import { ZoomButton } from "@/components/shared/ui/zoom-button";

export default function FilePage({ params }: { params: { fileId: string } }) {
  const { fileId } = params;
  const id = Number(fileId);

  const fileRef = useRef(null);
  const [currentValue, setCurrentValue] = useState<number>(100);

  const BASE_FONT_SIZE = 18;

  const NEW_FONT_SIZE = Math.round((BASE_FONT_SIZE * currentValue) / 100);

  const FONT_SIZE = `text-[${NEW_FONT_SIZE}px]`;

  const file: FileItem | undefined = getFileById(id);

  useEffect(() => {
    if (fileRef.current) {
      fileRef.current.classList.add("sssss");
    }
  }, [currentValue]);

  if (isNaN(id)) {
    return <div>Invalid file ID</div>;
  }
  if (!file) {
    return <div>File not found 🚫</div>;
  }
  return (
    <>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <Link
              className="text-primary-green-normal hover:underline"
              href={"/insights"}
            >
              Insights
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link
              className="text-primary-green-normal hover:underline"
              href={`/insights?tab=files`}
            >
              Files
            </Link>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <Link href={"#"} className="text-text-main-text hover:underline">
              {file.name}
            </Link>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <div className="mt-8">
        <FileDisplayCard file={file} />
      </div>

      <div className="mt-8 rounded-radius-md border border-borders-sub-light">
        <div className="py-[60px] px-[70px] flex w-full justify-end">
          <Button className="font-medium text-md" variant={"link"}>
            <DownloadIcon /> Download file
          </Button>
          <Button className="font-medium text-md" variant={"link"}>
            <ShareIcon /> Share file
          </Button>
        </div>

        <div className="px-[70px] grid grid-cols-3 items-center gap-10 justify-between">
          <div className="flex h-10 items-center">
            <SearchInput className="h-10" />
          </div>
          <div className="flex items-center justify-center">
            <ZoomButton
              currentValue={currentValue}
              setValue={setCurrentValue}
            />
          </div>
          <div className="flex justify-end">Pagination component</div>
        </div>

        <div className="my-[100px] mx-32 max-h-screen overflow-y-scroll ">
          {Array.from({ length: 90 }).map((val, index) => (
            <span
              className={`text-[#575758]  font-normal  `}
              key={index}
              style={{ fontSize: `${NEW_FONT_SIZE}px`, lineHeight: 1.6 }}
            >
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tenetur
              vero nemo eveniet quasi amet reiciendis? Accusantium quam voluptas
              quia sit similique nisi laudantium fuga! Porro praesentium
              assumenda eveniet quos temporibus. Lorem ipsum dolor sit, amet
              consectetur adipisicing elit. Iusto reiciendis perspiciatis
              laborum quo, veniam id, praesentium voluptatem explicabo odit
              maxime voluptate ad fugiat consequuntur voluptates illum
              perferendis sit consequatur harum. Lorem ipsum dolor sit amet
              consectetur adipisicing elit. Quia libero asperiores praesentium
              adipisci numquam expedita vitae distinctio velit corrupti nesciunt
              inventore minus ullam ipsam esse non, earum voluptatibus
              laboriosam illum.
              <br />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
