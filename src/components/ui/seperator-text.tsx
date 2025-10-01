import React from "react";

export const SeperatorText = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) => {
  const seperatorColor = "-zinc-300";

  return (
    <div className={`${className} w-full flex items-center gap-1`}>
      <div className={`h-px  w-full bg${seperatorColor}`}></div>
      <div className={`text${seperatorColor}`}>{children}</div>
      <div className={`h-px w-full bg${seperatorColor}`}></div>
    </div>
  );
};
