"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect } from "react";
import { Paginate } from "@/components/shared/layout/pagination";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import TabHeader from "@/components/tabs/tabs-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChatbotIcon, FilesEmptyIcon } from "@/components/ui/icons";
import { SearchInput } from "@/components/ui/search-input";
import { useListChatbots } from "@/hooks/chatbots/useListChatbots";
import { ChatbotCardSkeleton } from "../insights/_components/chatbot-card-skeleton";
import { ChatbotsHeader } from "./_components/layout/sections/header/chatbots-header";
import { ListChatbots } from "./_components/layout/sections/list-chatbots/list-chatbots";
import { LoadingChatbots } from "./_components/layout/sections/list-chatbots/loading-chatbots";

export default function ChatbotsPage({
	searchParams,
}: {
	searchParams: { page: string };
}) {
	const page = Number(searchParams?.page) || 1;
	const limit = 6;

	const offset = (page - 1) * limit;
	const { chatbots, loadingChatbots } = useListChatbots({
		limit: limit,
		offset: offset,
	});

	useEffect(() => {
		console.log(chatbots);
	}, [chatbots]);
	return (
		<>
			<ChatbotsHeader />
			<div className="pt-8 relative flex flex-col flex-1">
				<div className="w-full flex items-center justify-between">
					<h1 className="font-size-xl font-semibold">Chatbots details</h1>
					<Link href={"/chatbots/create"}>
						<Button variant={"primary"}>
							Create Chatbot <ChatbotIcon color="#fff" className="w-4 h-4" />
						</Button>
					</Link>
				</div>
				<div className="mt-6">
					<TabHeader>
						<TabHeader.SectionLeft>
							<SearchInput />
						</TabHeader.SectionLeft>
						<TabHeader.SectionRight>
							<div className="flex flex-col gap-2">
								{" "}
								<FilterButton />
								<FilterTag>Moroor</FilterTag>
							</div>
						</TabHeader.SectionRight>
					</TabHeader>
				</div>
				<div className="mt-4 flex-1 flex flex-col justify-between">
					<div className="grid grid-cols-3 gap-4 overflow-auto ">
						{loadingChatbots ? (
							<LoadingChatbots />
						) : (
							<Suspense fallback={<>Loading...</>}>
								<ListChatbots chatbots={chatbots?.items ?? []} />
							</Suspense>
						)}
					</div>

					<div className="mt-4">
						<Paginate
							limit={limit}
							offset={offset}
							total={chatbots?.total ?? 0}
						/>
					</div>
				</div>
			</div>
		</>
	);
}
