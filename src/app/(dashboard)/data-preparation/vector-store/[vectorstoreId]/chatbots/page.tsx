"use client";
import React from "react";
import { EmptyChatbots } from "@/app/(dashboard)/chatbots/_components/layout/sections/empty/empty-chatbots";
import { LoadingChatbots } from "@/app/(dashboard)/chatbots/_components/layout/sections/list-chatbots/loading-chatbots";
import { Paginate } from "@/components/shared/layout/pagination";
import { usePagination } from "@/hooks/usePagination";
import { useRelatedChatbotsVectorstore } from "@/hooks/vectorstore/useRelatedChatbotsVectorstore";
import { ChatbotsHeader } from "../_components/sections/chatbots/chatbots-header";
import { EmptyRelatedChabots } from "../_components/sections/chatbots/empty-chatbots";
import { ListRelatedChatbots } from "../_components/sections/chatbots/list-chatbots";
import { LoadingListRelatedChatbots } from "../_components/sections/chatbots/loading-list-chatbots";

export default function VectorStoreChatbotsPage({
	params,
}: {
	params: { vectorstoreId: string };
}) {
	const vectorStoreId = Number(params.vectorstoreId);
	const { limit, offset } = usePagination({ limit: 6 });
	const {
		relatedChatbots,
		isEmptyRelatedChatbots,
		totalRelatedChatbots,
		loadingRelatedChatbots,
	} = useRelatedChatbotsVectorstore({
		limit: limit,
		offset: offset,
		vectorStoreId: vectorStoreId,
	});

	if (isEmptyRelatedChatbots) {
		return (
			<div className="flex flex-col gap-6 flex-1">
				<ChatbotsHeader />
				<EmptyRelatedChabots />
			</div>
		);
	}

	if (loadingRelatedChatbots) {
		return (
			<div className="flex flex-col flex-1 gap-6">
				<ChatbotsHeader />
				<LoadingListRelatedChatbots />
			</div>
		);
	}
	return (
		<>
			<div className="flex flex-col gap-6 flex-1">
				<ChatbotsHeader />

				<ListRelatedChatbots relatedChatbots={relatedChatbots} />
			</div>
			<Paginate limit={limit} offset={offset} total={totalRelatedChatbots} />
		</>
	);
}
