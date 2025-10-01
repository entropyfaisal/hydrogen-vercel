import { FileItem } from "@/lib/files";
import { ChevronRightIcon, UserIcon } from "@/components/ui/icons";
import React, { createContext, useContext } from "react";
import Link from "next/link";

type FileGridCardProps = {
  used: boolean;
  children?: React.ReactNode;
};

const FileGridCardContext = createContext<{ file: FileItem } | undefined>(
  undefined
);

export const fileBgColor: Record<FileItem["type"], string> = {
  pdf: "bg-[#FFC9C433]/20",
  docx: "bg-[#81BDFE33]/20",
  pptx: "bg-[#FEF0C733]/20",
  txt: "bg-[#171717]/20",
  xlsx: "bg-primary-green-normal/20",
};

export const FileGridCard = ({
  file,
  children,
}: {
  file: FileItem;
  children: React.ReactNode;
}) => {
  return (
    <FileGridCardContext.Provider value={{ file }}>
      <div className=" border-borders-sub-light border rounded-radius-md grid grid-rows-2">
        {children}
      </div>
    </FileGridCardContext.Provider>
  );
};

const Header = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(FileGridCardContext);

  if (!context) throw new Error("FileGridCard.Header must be in FileGridCard");

  const { file } = context;
  return (
    <div
      className={fileBgColor[file.type] + ` px-4 py-2.5 rounded-t-radius-md`}
    >
      {children}
    </div>
  );
};

const Body = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(FileGridCardContext);

  if (!context) throw new Error("FileGridCard.Header must be in FileGridCard");

  const { file } = context;

  return <div className="py-8 px-8 ">{children}</div>;
};

const Badges = ({ children }: { children: React.ReactNode }) => {
  const context = useContext(FileGridCardContext);

  if (!context) throw new Error("FileGridCard.Header must be in FileGridCard");

  const { file } = context;

  return <div className="mt-4 flex flex-wrap gap-2">{children}</div>;
};

const Footer = ({ email }: { email: string }) => {
  const context = useContext(FileGridCardContext);

  if (!context) throw new Error("FileGridCard.Header must be in FileGridCard");

  const { file } = context;

  return (
    <div className="mt-4 flex w-full justify-between">
      <div className="flex items-center gap-1 font-normal text-text-sub-text-light text-sm">
        <UserIcon className="w-[18px] h-[18px]" /> <p>{email}</p>
      </div>
      <Link
        href={`/insights/file/${file.id}`}
        className="flex items-center text-xs gap-1 cursor-pointer hover:underline"
      >
        <p>Details</p>
        <ChevronRightIcon className="w-4 h-4" />
      </Link>
    </div>
  );
};

FileGridCard.Header = Header;
FileGridCard.Body = Body;
FileGridCard.Badges = Badges;
FileGridCard.Footer = Footer;

export default FileGridCard;
