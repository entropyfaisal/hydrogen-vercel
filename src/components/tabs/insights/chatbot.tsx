import React, { useState } from "react";
import { ChatbotCard } from "@/app/(dashboard)/insights/_components/chatbot-card";
import { ChatbotCardSkeleton } from "@/app/(dashboard)/insights/_components/chatbot-card-skeleton";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import {
	ArrowRightIcon,
	CardChatbotIcon,
	ChatbotIcon,
	ChevronRightIcon,
	UserIcon,
} from "@/components/ui/icons";
import { SearchInput } from "@/components/ui/search-input";
import { TabTitle } from "@/components/ui/typography";
import { chatbots } from "../../../lib/chatbots";
import TabHeader from "../tabs-header";

export const InsightsChatbotTab = () => {
	const [isLoading, _setIsLoading] = useState<boolean>(false);

	return (
		<>
			<div>
				<TabTitle>Chatbot details</TabTitle>
				<TabHeader>
					<TabHeader.SectionLeft className="flex flex-col gap-6">
						<SearchInput />
					</TabHeader.SectionLeft>
					<TabHeader.SectionRight className="flex flex-col gap-2 justify-end h-full">
						<div className="ml-auto">
							<FilterButton>Filter</FilterButton>
						</div>
						<div className="flex flex-wrap gap-2">
							<FilterTag>OpenAI</FilterTag>
							<FilterTag>Anthropik</FilterTag> <FilterTag>OpenAI</FilterTag>
						</div>
					</TabHeader.SectionRight>
				</TabHeader>
			</div>

			<div className="my-4">
				<div className="@container">
					<div className="grid @[600px]:grid-cols-2 @[950px]:grid-cols-3 gap-4">
						{!isLoading
							? chatbots.map((chatbot) => (
									<ChatbotCard chatbot={chatbot} key={chatbot.id} />
								))
							: Array.from({ length: 6 }).map((_, _index) => (
									<ChatbotCardSkeleton />
								))}
					</div>
				</div>
			</div>
		</>
	);
};
