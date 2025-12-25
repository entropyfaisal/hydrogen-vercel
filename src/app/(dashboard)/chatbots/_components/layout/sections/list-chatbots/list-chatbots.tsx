import React from "react";
import { ChatbotCard } from "@/app/(dashboard)/insights/_components/chatbot-card";
import type { Chatbot } from "@/lib/types";

export const ListChatbots = ({ chatbots }: { chatbots: Chatbot[] }) => {
	return (
		<>
			{chatbots?.map((chatbot: Chatbot) => (
				<ChatbotCard
					id={chatbot.id}
					title={chatbot.title}
					description={chatbot.description}
					email={chatbot.createdBy}
					key={chatbot.id}
				/>
			))}
		</>
	);
};
