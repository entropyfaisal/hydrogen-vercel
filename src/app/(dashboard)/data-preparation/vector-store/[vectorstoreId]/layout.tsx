"use client";
import type React from "react";
import { TabMenu } from "@/components/shared/layout/tab-menu";
import { AnalyticIcon, ChatbotIcon, FileIcon } from "@/components/ui/icons";
import type { menuItem } from "@/lib/types";
import { VectorstoreDisplay } from "./_components/ui/vectorstore-display";
import VectorstoreDisplaySkeleton from "./_components/ui/vectorstore-display-skeleton";
import { useSingleVectorStore } from "./_hooks/vectorstore";

export default function VectorStore({
	children,
	params,
}: {
	params: { vectorstoreId: string };
	children: React.ReactNode;
}) {
	const vectorstoreId = params.vectorstoreId;
	const id = Number(params.vectorstoreId);
	const { vectorStore, isLoading, error } = useSingleVectorStore({
		vectorstoreId: id,
	});

	const menuItems: menuItem[] = [
		{ item: "files", title: "Files", icon: FileIcon },
		{ item: "chatbots", title: "Chatbots", icon: ChatbotIcon },
		{ item: "statistics", title: "Statistics", icon: AnalyticIcon },
	];

	if (isLoading) return <VectorstoreDisplaySkeleton />;
	if (error) return <h1>Error</h1>;
	return (
		<>
			<VectorstoreDisplay vectorstore={vectorStore} />
			<TabMenu
				currentUrl={`data-preparation/vector-store/${vectorstoreId}`}
				tabMenu={menuItems}
			/>

			<div className="mt-8 flex-col flex flex-1">{children}</div>
		</>
	);
}
