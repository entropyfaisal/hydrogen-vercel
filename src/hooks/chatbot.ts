import { zodResolver } from "@hookform/resolvers/zod";
import type { SetStateAction } from "jotai";
import type React from "react";
import { useForm } from "react-hook-form";
import {
	ChatbotSchema,
	type ChatbotType,
} from "@/app/(dashboard)/chatbots/_lib/types";
import { apiClient } from "@/lib/axios";

export const useSingleChatbot = ({
	id,
	draft,
	setCreation,
}: {
	id?: number;
	draft?: ChatbotType;
	setCreation?: React.Dispatch<SetStateAction<boolean>>;
}) => {
	const form = useForm<ChatbotType>({
		resolver: zodResolver(ChatbotSchema),
		defaultValues: draft,
	});

	const createChatbot = async (data: ChatbotType) => {
		apiClient
			.post("/chatbots/", data)
			.then((_res) => {
				console.log("successful");
				setCreation?.(true);
			})
			.catch((e) => console.error(e));
	};

	return { form, createChatbot };
};
