import React from "react";
import useSWR from "swr";
import { apiClient } from "@/lib/axios";
import type { FileResponse } from "@/lib/types";

export const useListFiles = ({
	limit,
	offset,
}: {
	limit: number;
	offset: number;
}) => {
	type listFilesResponse = {
		items: FileResponse[];
		total: number;
		offset: number;
		limit: number;
	};
	const {
		data: files,
		isLoading: loadingFiles,
		error: errorFiles,
		isValidating: validatingFiles,
	} = useSWR<listFilesResponse>("list_files", async () =>
		apiClient
			.get(`/files?limit=${limit}&offset=${offset}`)
			.then((res) => res.data)
			.catch((e) => console.log(e)),
	);

	const empty = files?.items.length === 0;

	return { files, loadingFiles, errorFiles, empty, validatingFiles };
};
