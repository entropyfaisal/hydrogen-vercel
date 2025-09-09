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

export const AppSidebar = () => {
  const mainItems = [
    { name: "Overview", icon: HouseIcon },
    { name: "Insights", icon: ChartIcon },
  ];

  const creationItems = [
    { name: "Data Preparation", icon: LabIcon },
    { name: "Chatbots", icon: BrainIcon },
  ];

  const adminItems = [
    { name: "User management", icon: UsersIcon },
    { name: "Logs", icon: LogIcon },
  ];

  const { open, setOpen } = useSidebar();

  return (
    <Sidebar collapsible="icon" className="" variant="sidebar">
      <SidebarHeader className="p-4">
        <div className="flex justify-between items-center">
          {open ? (
            <>
              <EntropyLogo />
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
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item, index) => (
                <SidebarMenuItem key={index}>
                  {" "}
                  <SidebarMenuButton asChild>
                    <Link href={"#"}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Creation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {creationItems.map((item, index) => (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href={"#"}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Admin</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {adminItems.map((item, index) => (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href={"#"}>
                      <item.icon />
                      <span>{item.name}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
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
