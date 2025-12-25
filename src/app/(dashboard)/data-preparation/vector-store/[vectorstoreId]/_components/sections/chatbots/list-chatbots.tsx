import React from "react";
import { ChatbotCard } from "@/app/(dashboard)/insights/_components/chatbot-card";
import { usePagination } from "@/hooks/usePagination";
import { useRelatedChatbotsVectorstore } from "@/hooks/vectorstore/useRelatedChatbotsVectorstore";
import type { RelatedChatbot } from "@/lib/types";

export const ListRelatedChatbots = ({
	relatedChatbots,
}: {
	relatedChatbots: RelatedChatbot[];
}) => {
	return (
		<div className="@container">
			<div className="grid @[400px]:grid-cols-2 @[1100px]:grid-cols-3 gap-4">
				{relatedChatbots?.map((chatbot: RelatedChatbot) => (
					<ChatbotCard
						id={chatbot.id}
						title={chatbot.title}
						description={chatbot.description}
						email={chatbot.created_by_email}
					/>
				))}
			</div>
		</div>
	);
};
