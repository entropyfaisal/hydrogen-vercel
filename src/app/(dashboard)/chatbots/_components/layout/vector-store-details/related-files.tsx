import { useEffect } from "react";
import { useSingleVectorStore } from "@/app/(dashboard)/data-preparation/vector-store/[vectorstoreId]/_hooks/vectorstore";
import { Badge } from "@/components/ui/badge";
import { FileIcon } from "@/components/ui/icons";
import type { KnowledgebaseFileItem } from "@/lib/types";
import { SkeletonRelatedFiles } from "./skeleton-related-files";

export const VectorStoreRelatedFiles = ({ id }: { id: number }) => {
	const { files, isFilesLoading } = useSingleVectorStore({
		vectorstoreId: id,
		limit: 10,
		offset: 0,
		getRelatedFiles: true,
	});

	useEffect(() => {
		console.log(files);
	}, [files]);

	if (isFilesLoading) {
		return <SkeletonRelatedFiles />;
	}
	return (
		<div className="flex flex-col gap-4">
			<div className="flex justify-between ">
				<h1 className="font-size-sm font-medium">Related files</h1>
				<Badge variant={"status_green"}>{files.total} files</Badge>
			</div>
			<div className="p-5 border border-borders-sub-light rounded-2xl h-full flex flex-col gap-2 overflow-y-scroll">
				{files?.items?.map((file: KnowledgebaseFileItem) => (
					<div key={file.file.id} className="flex gap-2 items-center">
						<FileIcon className="w-5 h-5" color="var(--primary-green-normal)" />
						<div className="grid text-start">
							<h1 className="font-size-sm text-text-main-text">
								{file.file.title}
							</h1>
							<p className="font-size-2xs text-text-sub-text-light">
								2.4 MB . Uploaded {file.file.created_at}
							</p>
						</div>
					</div>
				))}
			</div>
		</div>
	);
};
