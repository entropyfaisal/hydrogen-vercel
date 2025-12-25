import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { GetChatbotResponse } from "@/lib/types";

export const useChatbot = ({ chatbotId }: { chatbotId: number }) => {
	const { data: chatbot, isLoading: loadingChatbot } =
		useSWR<GetChatbotResponse>(["get_chatbot", chatbotId], () =>
			apiClient
				.get(`/chatbots/${chatbotId}`)
				.then((res) => res.data)
				.catch((e) => console.log(e)),
		);

	return { chatbot, loadingChatbot };
};
