import React from "react";
import { ChatbotCard } from "@/app/(dashboard)/insights/_components/chatbot-card";
import { ChatbotCardSkeleton } from "@/app/(dashboard)/insights/_components/chatbot-card-skeleton";
import { usePagination } from "@/hooks/usePagination";
import { useRelatedChatbotsVectorstore } from "@/hooks/vectorstore/useRelatedChatbotsVectorstore";
import { RelatedChatbot } from "@/lib/types";

export const LoadingListRelatedChatbots = () => {
	return (
		<div className="@container">
			<div className="grid @[400px]:grid-cols-2 @[1100px]:grid-cols-3 gap-4">
				{Array.from({ length: 6 }).map((_, _i) => (
					<ChatbotCardSkeleton />
				))}
			</div>
		</div>
	);
};
