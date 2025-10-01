import React from "react";

type typography = {
  className?: any;
  children: React.ReactNode;
};

export const Title = ({ className, children }: typography) => {
  return <h1 className="text-2xl font-semibold">{children}</h1>;
};

export const SubTitle = ({ className, children }: typography) => {
  return <p className="text-text-sub-text text-md font-normal">{children}</p>;
};

export const DisplayCardTitle = ({ className, children }: typography) => {
  return (
    <h2 className="text-xl text-text-main-text font-semibold">{children}</h2>
  );
};

export const TabTitle = ({ className, children }: typography) => {
  return <h2 className="text-xl font-semibold">{children}</h2>;
};

export const ChartTitle = ({ className, children }: typography) => {
  return <h2 className="text-sm font-bold">{children}</h2>;
};
