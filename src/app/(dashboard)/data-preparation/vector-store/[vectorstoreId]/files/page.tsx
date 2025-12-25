"use client";
import { useAtom } from "jotai";
import { useSearchParams } from "next/navigation";
import React from "react";
import { useSubmitUploadRelatedFiles } from "@/actions/vectorstore/uploadRelatedFiles";
import { Paginate } from "@/components/shared/layout/pagination";
import { FilesTabularSkeleton } from "@/components/tabs/insights/files/tabular-skeleton";
import { FilesTabularView } from "@/components/tabs/insights/files/tabular-view";
import { Pagination } from "@/components/ui/pagination";
import { useRelatedFilesVectorstore } from "@/hooks/vectorstore/useRelatedFilesVectorstore";
import { OpenUploadFileAtom } from "@/lib/atoms";
import { FilesEmpty } from "../../../files/_components/layout/files-empty";
import { UploadFile } from "../../../files/_components/layout/upload-file";
import { FilesHeader } from "../_components/sections/files/files-header";
import { FilesRelatedVectorstores } from "../_components/sections/files/related-vectorstores";

export default function VectorStoreFilesPage({
	params,
}: {
	params: { vectorstoreId: string };
}) {
	const searchParams = useSearchParams();
	const page = Number(searchParams.get("page")) || 1;
	const limit = 10;
	const offset = (page - 1) * limit;
	const {
		relatedFiles,
		loadingRelatedFiles,
		emptyRelatedFiles,
		relatedFilesResponse,
	} = useRelatedFilesVectorstore({
		limit: limit,
		offset: offset,
		vectorStoreId: Number(params.vectorstoreId),
	});

	const vectorStoreId = Number(params.vectorstoreId);

	const { submitUploadRelatedFiles } = useSubmitUploadRelatedFiles();

	const [openUploadFile, setOpenUploadFile] =
		useAtom<boolean>(OpenUploadFileAtom);
	if (loadingRelatedFiles) {
		return (
			<>
				<FilesHeader />
				<div className="mt-4">
					<FilesTabularSkeleton rows={10} />
				</div>
			</>
		);
	}

	if (emptyRelatedFiles) {
		return (
			<>
				<UploadFile
					open={openUploadFile}
					setOpen={setOpenUploadFile}
					submit={submitUploadRelatedFiles}
					vectorStoreId={vectorStoreId}
				/>
				<div className="mt-8 relative w-full h-[500px]">
					<FilesEmpty />
				</div>
			</>
		);
	}
	return (
		<>
			<UploadFile
				open={openUploadFile}
				setOpen={setOpenUploadFile}
				submit={submitUploadRelatedFiles}
				vectorStoreId={vectorStoreId}
			/>

			<FilesRelatedVectorstores />
			<div className="flex flex-col flex-1">
				<FilesHeader />
				<div className="flex flex-col flex-1 mt-4">
					<FilesTabularView files={relatedFiles ?? []} />
				</div>
				<Paginate
					limit={limit}
					offset={offset}
					total={relatedFilesResponse?.total ?? 0}
				/>
			</div>
		</>
	);
}
