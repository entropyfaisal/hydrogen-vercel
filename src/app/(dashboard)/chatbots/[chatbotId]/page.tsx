"use client";
import React from "react";
import { useChatbot } from "@/hooks/chatbots/useChatbot";
import { ChatbotDisplayCard } from "../../insights/chatbot/_components/chatbot-display-card";
import { SkeletonChatbotDisplayCard } from "../../insights/chatbot/_components/skeleton-chatbot-display";

export default function ViewChatbotPage({
	params,
}: {
	params: { chatbotId: string };
}) {
	const chatbotId = Number(params.chatbotId);

	const { chatbot, loadingChatbot } = useChatbot({ chatbotId: chatbotId });

	if (loadingChatbot) return <SkeletonChatbotDisplayCard />;
	return (
		<div>
			<ChatbotDisplayCard
				title={chatbot?.title}
				description={chatbot?.description}
				email={chatbot?.created_by_email}
			/>
		</div>
	);
}
