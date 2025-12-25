// DynamicRightSidebar.tsx (Revised)
"use client";
import { XIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useDynamicSidebar } from "./right-sidebar-provider";

export default function DynamicRightSidebar() {
	const { isOpen, content, title, closeSidebar } = useDynamicSidebar();

	// Define the OPEN width.
	const openWidthClass = "w-[540px]";
	const _pathname = usePathname(); // ⬅️ Get the current route path

	// Set the CSS classes based on state
	const sidebarClasses = isOpen
		? openWidthClass // When open, take the full width
		: "w-0"; // When closed, take zero width

	// Note: We remove translate-x because the width change handles the shift
	// and we remove fixed/h-screen because it is now managed by Flexbox
	useEffect(() => {
		// When the 'pathname' changes (i.e., the user navigates to a new page),
		// we close the sidebar to reset the UI state.
		if (isOpen) {
			closeSidebar();
		}
	}, [closeSidebar, isOpen]); // Reruns whenever the route changes

	return (
		<aside
			className={`
        transition-all duration-300 ease-in-out 
        bg-card  h-full 
        ${sidebarClasses} 
        flex-shrink-0
        overflow-hidden 
      `}
		>
			{/* ... inner content (flex-col h-full, fixed header, scrollable body) remains the same ... */}
			{content && isOpen && (
				<div
					className={`flex flex-col h-screen fixed border-l border-border right-0 top-0 ${openWidthClass}`}
				>
					{/* 1. Fixed Header Area */}
					<div className="flex justify-between items-start transition-all duration-300 ease-in-out border-border flex-shrink-0">
						<h3 className="text-2xl font-bold">{title}</h3>
						<Button
							className="p-8 hover:bg-transparent"
							variant="ghost"
							size="sm"
							onClick={closeSidebar}
						>
							<XIcon className="w-4 h-4" />
						</Button>
					</div>

					{/* 2. Scrollable Content Area */}
					<div className="flex-grow overflow-y-auto ">{content}</div>
				</div>
			)}
		</aside>
	);
}
