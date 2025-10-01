import React from "react";

// Helper function to get children by display name
const getChildrenOnDisplayName = (
  children: React.ReactNode,
  displayName: string
) => {
  return React.Children.toArray(children).filter((child) => {
    if (!React.isValidElement(child)) return false;

    // Check if type is a function component with displayName
    return (
      typeof child.type === "function" &&
      (child.type as React.FunctionComponent).displayName === displayName
    );
  });
};

const TabHeader = ({ children }: { children?: React.ReactNode }) => {
  const leftSections = getChildrenOnDisplayName(children, "LeftSection");
  const rightSections = getChildrenOnDisplayName(children, "RightSection");

  return (
    <div className="mt-8 flex w-full justify-between">
      <div>{leftSections}</div>
      <div>{rightSections}</div>
    </div>
  );
};

const HeaderLeftSection = ({
  children,
  ...props
}: {
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className="flex flex-col gap-2" {...props}>
      {children}
    </div>
  );
};

HeaderLeftSection.displayName = "LeftSection";

const HeaderRightSection = ({
  children,
  ...props
}: {
  children: React.ReactNode;
} & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <div className="flex flex-col gap-2" {...props}>
      {children}
    </div>
  );
};

HeaderRightSection.displayName = "RightSection";

// Attach subcomponents to main component
TabHeader.SectionLeft = HeaderLeftSection;
TabHeader.SectionRight = HeaderRightSection;

export default TabHeader;

// Usage example:
/*
<TabHeader>
  <TabHeader.SectionLeft>
    <h1>Left Content</h1>
    <p>Some description</p>
  </TabHeader.SectionLeft>
  
  <TabHeader.SectionRight>
    <button>Right Button</button>
  </TabHeader.SectionRight>
</TabHeader>
*/
