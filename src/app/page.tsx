import Image from "next/image";
import styles from "./page.module.css";
import { AppSidebar } from "@/components/app-sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function Home() {
  return (
    <main >
      <h1>h</h1>
      <SidebarProvider><AppSidebar/><h1>hi</h1></SidebarProvider>
    
      <h1 className="text-primary-green-normal">hi</h1>
    </main>
  );
}
