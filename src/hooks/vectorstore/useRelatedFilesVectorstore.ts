import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { ListVectorstoreRelatedFilesResonse } from "@/lib/types";

export const useRelatedFilesVectorstore = ({
	limit,
	offset,
	vectorStoreId,
}: {
	limit: number;
	offset: number;
	vectorStoreId: number;
}) => {
	const {
		data: relatedFilesResponse,
		isLoading: loadingRelatedFiles,
		error: errorRelatedFiles,
	} = useSWR<ListVectorstoreRelatedFilesResonse>(
		["list_related_vectorstore_files", vectorStoreId],
		() =>
			apiClient
				.get(`/knowledge_bases/${vectorStoreId}/files`)
				.then((res) => res.data)
				.catch((e) => console.log(e)),
	);

	const relatedFiles = relatedFilesResponse?.items.map((item) => item.file);

	const emptyRelatedFiles = relatedFiles?.length === 0;

	return {
		relatedFilesResponse,
		loadingRelatedFiles,
		errorRelatedFiles,
		relatedFiles,
		emptyRelatedFiles,
	};
};
