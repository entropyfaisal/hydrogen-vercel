import { useAtom } from "jotai";
import { mutate } from "swr";
import type { UploadFilesType } from "@/app/(dashboard)/data-preparation/_hooks/upload-file";
import { OpenUploadFileAtom } from "@/lib/atoms";
import { apiClient } from "@/lib/axios";

export function useSubmitUploadRelatedFiles() {
	const [_, setOpenUpload] = useAtom(OpenUploadFileAtom);

	const submitUploadRelatedFiles = async (
		data: UploadFilesType,
		vectorStoreId?: number,
	) => {
		const formData = new FormData();
		data.files.forEach((file) => {
			formData.append("files", file);
		});

		try {
			const res = await apiClient.post(
				`/knowledge_bases/${vectorStoreId}/files/upload`,
				formData,
				{
					headers: { "Content-Type": "multipart/form-data" },
				},
			);

			console.log(res.data);
			setOpenUpload(false);
			mutate(["list_related_vectorstore_files", vectorStoreId]);
		} catch (e) {
			console.log(e);
		}
	};

	return { submitUploadRelatedFiles };
}
