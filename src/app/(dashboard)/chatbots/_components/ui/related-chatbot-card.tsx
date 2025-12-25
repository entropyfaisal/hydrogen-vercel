import React from "react";
import { Badge } from "@/components/ui/badge";
import { ChatbotIcon } from "@/components/ui/icons";
import type { RelatedChatbotType } from "@/lib/types";

export const RelatedChatbot = ({
	chatbot,
}: {
	chatbot: RelatedChatbotType;
}) => {
	return (
		<div className="border border-borders-sub-light rounded-lg px-3 py-2 flex flex-col gap-4">
			<div className="flex gap-2 items-center">
				<ChatbotIcon className="w-4 h-4" />
				<p className="font-size-xs font-medium">{chatbot.title}</p>
			</div>
			<div className="flex gap-1">
				{chatbot.tags.map((tag) => (
					<Badge variant={"blue"} key={tag} className="text-[8px] font-bold">
						{tag}
					</Badge>
				))}
			</div>
		</div>
	);
};
