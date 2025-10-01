"use client";
import React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "./ui/sidebar";
import {
  ArrowLeftIcon,
  BrainIcon,
  ChartIcon,
  EntropyLogo,
  HouseIcon,
  UsersIcon,
  LabIcon,
  LogIcon,
  CogIcon,
  ArrowRightIcon,
} from "./ui/icons";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const AppSidebar = () => {
  const mainItems = [
    { name: "Overview", icon: HouseIcon, url: "/" },
    { name: "Insights", icon: ChartIcon, url: "/insights" },
  ];

  const creationItems = [
    { name: "Data Preparation", icon: LabIcon, url: "/data-preparation" },
    { name: "Chatbots", icon: BrainIcon, url: "/chatbots" },
  ];

  const adminItems = [
    { name: "User management", icon: UsersIcon, url: "/users" },
    { name: "Logs", icon: LogIcon, url: "logs" },
  ];

  const menuItems = {
    main: [
      { name: "Overview", icon: HouseIcon, url: "/" },
      { name: "Insights", icon: ChartIcon, url: "/insights" },
    ],
    creation: [
      { name: "Data Preparation", icon: LabIcon, url: "/data-preparation" },
      { name: "Chatbots", icon: BrainIcon, url: "/chatbots" },
    ],

    admin: [
      { name: "User management", icon: UsersIcon, url: "/users" },
      { name: "Logs", icon: LogIcon, url: "logs" },
    ],
  };

  const groupLabels: Record<keyof typeof menuItems, string> = {
    main: "Main",
    creation: "Creation",
    admin: "Admin",
  };

  const { open, setOpen } = useSidebar();

  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="" variant="sidebar">
      <SidebarHeader className="p-4">
        <div className="flex justify-between items-center">
          {open ? (
            <>
              <EntropyLogo className="h-4" />
              <ArrowLeftIcon
                onClick={() => {
                  setOpen(!open);
                }}
                className="hover:bg-backgrounds-medium hover:border hover:rounded cursor-pointer w-6 h-6"
              />
            </>
          ) : (
            <ArrowRightIcon
              onClick={() => {
                setOpen(true);
              }}
              className="hover:bg-backgrounds-medium hover:border hover:rounded cursor-pointer w-6 h-6"
            />
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        {Object.entries(menuItems).map(([key, items], groupIndex) => (
          <React.Fragment key={key}>
            {groupIndex > 0 && <SidebarSeparator />}
            <SidebarGroup>
              <SidebarGroupLabel className={`${!open && "mx-auto"}`}>
                {groupLabels[key as keyof typeof menuItems]}
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item, index) => (
                    <SidebarMenuItem
                      className={`${!open && "flex justify-center"}`}
                      key={index}
                    >
                      <SidebarMenuButton
                        isActive={
                          pathname.split("/")[1] === item.url.split("/")[1]
                        }
                        asChild
                      >
                        <Link href={item.url}>
                          <item.icon />
                          <span>{item.name}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </React.Fragment>
        ))}
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
              <Link href={"#"}>
                <CogIcon /> Settings
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
};
