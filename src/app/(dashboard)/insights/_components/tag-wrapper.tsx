import React from "react";

export const TagWrapper = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex gap-1 items-center text-text-sub-text-light font-normal">
      {children}
    </div>
  );
};
