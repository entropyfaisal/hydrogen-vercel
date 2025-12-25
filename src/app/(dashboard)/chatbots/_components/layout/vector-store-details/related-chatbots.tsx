import React, { useEffect } from "react";
import { useSingleVectorStore } from "@/app/(dashboard)/data-preparation/vector-store/[vectorstoreId]/_hooks/vectorstore";
import type { RelatedChatbotType } from "@/lib/types";
import { RelatedChatbot } from "../../ui/related-chatbot-card";

export const VectorStoreRelatedChatbots = ({ id }: { id: number }) => {
	const { relatedChatbots, isChatbotsLoading } = useSingleVectorStore({
		vectorstoreId: id,
		limit: 10,
		offset: 0,
	});

	return (
		<div className="flex flex-col gap-4">
			<h1 className="font-size-sm font-medium">Related chatbots</h1>
			<div className="grid grid-cols-2 gap-3">
				{relatedChatbots?.items?.map((chatbot: RelatedChatbotType) => (
					<RelatedChatbot key={chatbot.id} chatbot={chatbot} />
				))}
			</div>
		</div>
	);
};
