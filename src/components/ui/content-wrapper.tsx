"use client";

import { useRightSidebar } from "./right-sidebar-provider";

export function ContentWrapper({ children }: { children: React.ReactNode }) {
	const { open, width } = useRightSidebar();

	return (
		<div
			className="transition-all duration-300"
			style={{
				marginRight: open ? width : 0, // only shift when sidebar is open
			}}
		>
			{children}
		</div>
	);
}
