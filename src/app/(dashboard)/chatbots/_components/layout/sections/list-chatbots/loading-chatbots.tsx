import React from "react";
import { ChatbotCardSkeleton } from "@/app/(dashboard)/insights/_components/chatbot-card-skeleton";

export const LoadingChatbots = () => {
	return (
		<>
			{Array.from({ length: 6 }).map((_, i) => (
				<ChatbotCardSkeleton key={i} />
			))}
		</>
	);
};
