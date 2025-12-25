import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { ListFileRelatedVectorStoreResponse } from "@/lib/types";

export const useRelatedVectorstores = ({ fileId }: { fileId: number }) => {
	const {
		data: relatedVectorStoresResponse,
		isLoading: loadingRelatedVectorStores,
	} = useSWR<ListFileRelatedVectorStoreResponse>(
		["list_related_vectorstores", fileId],
		() =>
			apiClient
				.get(`/files/${fileId}/knowledge_bases`)
				.then((res) => res.data)
				.catch((e) => console.log(e)),
	);

	const relatedVectorStores = relatedVectorStoresResponse?.items;
	const isEmptyRelatedVectorStores = relatedVectorStores?.length === 0;

	return {
		relatedVectorStores,
		loadingRelatedVectorStores,
		isEmptyRelatedVectorStores,
		relatedVectorStoresResponse,
	};
};
