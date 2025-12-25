import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { ListChatbotResponse } from "@/lib/types";

export const useListChatbots = ({
	limit,
	offset,
}: {
	limit: number;
	offset: number;
}) => {
	const {
		data: chatbots,
		isLoading: loadingChatbots,
		error: errorChatbots,
	} = useSWR<ListChatbotResponse>("list_chatbots", () =>
		apiClient
			.get(`/chatbots?limit=${limit}&offset=${offset}`)
			.then((res) => res.data)
			.catch((e) => console.log(e)),
	);

	const emptyChatbots = chatbots?.items.length === 0;

	return { chatbots, loadingChatbots, errorChatbots, emptyChatbots };
};
