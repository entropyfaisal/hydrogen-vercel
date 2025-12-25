"use client";
import React from "react";
import { TabMenu } from "@/components/shared/layout/tab-menu";
import { AnalyticIcon, ChatbotIcon, FileIcon } from "@/components/ui/icons";
import type { menuItem } from "@/lib/types";
import { VectorstoreDisplay } from "../ui/vectorstore-display";

export const VectorStoreHeader = ({ vectorStore }: { vectorStore: any }) => {
	const menuItems: menuItem[] = [
		{ item: "files", title: "Files", icon: FileIcon },
		{ item: "chatbots", title: "Chatbots", icon: ChatbotIcon },
		{ item: "statistics", title: "Statistics", icon: AnalyticIcon },
	];
	return (
		<>
			<VectorstoreDisplay vectorstore={vectorStore} />
			<TabMenu
				currentUrl={`data-preparation/vector-store/${vectorStore.id}`}
				tabMenu={menuItems}
			/>
		</>
	);
};
