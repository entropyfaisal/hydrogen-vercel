import React from "react";

export const InputWrapper = ({
  children,
  ...props
}: {
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className="grid gap-2" {...props}>
      {children}
    </div>
  );
};
