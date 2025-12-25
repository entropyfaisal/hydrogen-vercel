"use client";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import {
	filesResponse,
	type KnowledgebaseFilesResponse,
	type vectorStore,
} from "@/lib/types";

export const useSingleVectorStore = ({
	vectorstoreId,
	limit,
	offset,
	getRelatedFiles,
}: {
	vectorstoreId: number;
	limit?: number;
	offset?: number;
	getRelatedFiles?: boolean;
}) => {
	const {
		data: vectorStore,
		isLoading,
		error,
		mutate,
	} = useSWR<vectorStore>(
		vectorstoreId ? ["list_knowledge_bases", vectorstoreId] : null,
		async () =>
			await apiClient
				.get(`/knowledge_bases/${vectorstoreId}`)
				.then((res) => res.data)
				.catch((e) => {
					console.log(e);
					throw e;
				}),
	);
	const shouldFetchFiles =
		vectorstoreId &&
		limit !== undefined &&
		offset !== undefined &&
		getRelatedFiles;

	const {
		data: files,
		isLoading: isFilesLoading,
		error: filesError,
	} = useSWR<KnowledgebaseFilesResponse>(
		// The key is only valid when shouldFetchFiles is true
		shouldFetchFiles
			? ["get_knowledge_base_files", vectorstoreId, limit, offset]
			: null,
		async () =>
			await apiClient
				.get(
					// TypeScript guards or runtime checks ensure limit and offset are numbers here
					`/knowledge_bases/${vectorstoreId}/files?limit=${limit}&offset=${offset}`,
				)
				.then((res) => res.data)
				.catch((e) => {
					console.log(e);
					throw e;
				}),
	);

	const shouldFetchChatbots =
		vectorstoreId && limit !== undefined && offset !== undefined;
	const { data: relatedChatbots = [], isLoading: isChatbotsLoading } = useSWR(
		shouldFetchChatbots
			? ["get_related_chatbots", vectorstoreId, limit, offset]
			: null,
		async () =>
			await apiClient
				.get(
					`/chatbots/by_kb_id/${vectorstoreId}?limit=${limit}&offset=${offset}`,
				)
				.then((res) => res.data)
				.catch((e) => console.log(e)),
	);

	return {
		vectorStore,
		isLoading,
		error,
		mutate,
		files,
		isFilesLoading,
		filesError,
		relatedChatbots,
		isChatbotsLoading,
	};
};
