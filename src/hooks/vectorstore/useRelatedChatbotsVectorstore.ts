import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { ListRelatedChatbotsResponse } from "@/lib/types";

export const useRelatedChatbotsVectorstore = ({
	limit,
	offset,
	vectorStoreId,
}: {
	limit: number;
	offset: number;
	vectorStoreId: number;
}) => {
	const { data: relatedChatbotsResponse, isLoading: loadingRelatedChatbots } =
		useSWR<ListRelatedChatbotsResponse>(
			["list_related_chatbots", vectorStoreId],
			() =>
				apiClient
					.get(`/chatbots/by_kb_id/${vectorStoreId}`)
					.then((res) => res.data)
					.catch((e) => console.log(e)),
		);

	const relatedChatbots = relatedChatbotsResponse?.items;
	const isEmptyRelatedChatbots = relatedChatbots?.length === 0;
	const totalRelatedChatbots = relatedChatbotsResponse?.total ?? 0;

	return {
		relatedChatbots,
		relatedChatbotsResponse,
		loadingRelatedChatbots,
		isEmptyRelatedChatbots,
		totalRelatedChatbots,
	};
};
