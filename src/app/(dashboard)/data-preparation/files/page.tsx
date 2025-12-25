"use client";
import { atom, Provider, useAtom } from "jotai";
import { PlusIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useState } from "react";
import { useSubmitUploadFiles } from "@/actions/files/uploadFiles";
import { Paginate } from "@/components/shared/layout/pagination";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import { FilesTabularSkeleton } from "@/components/tabs/insights/files/tabular-skeleton";
import { FilesTabularView } from "@/components/tabs/insights/files/tabular-view";
import TabHeader from "@/components/tabs/tabs-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { TabTitle } from "@/components/ui/typography";
import { useListFiles } from "@/hooks/files/useListFiles";
import { OpenUploadFileAtom } from "@/lib/atoms";
import { DataPreparationHeader } from "../_components/data-preparation-header";
import { FilesRelatedVectorstores } from "../vector-store/[vectorstoreId]/_components/sections/files/related-vectorstores";
import { FilesEmpty } from "./_components/layout/files-empty";
import { UploadFile } from "./_components/layout/upload-file";

export default function DataPreparationFilesTab({
	searchParams,
}: {
	searchParams: { page: string };
}) {
	const page = Number(searchParams.page) || 1;
	const limit = 10;
	const offset = (page - 1) * limit;
	const { files, loadingFiles, empty, validatingFiles } = useListFiles({
		limit: limit,
		offset: offset,
	});

	console.log(searchParams);
	const [openUpload, setOpenUpload] = useAtom(OpenUploadFileAtom);
	const { submitUploadFiles } = useSubmitUploadFiles();
	return (
		<>
			<UploadFile
				open={openUpload}
				setOpen={setOpenUpload}
				submit={submitUploadFiles}
			/>
			<FilesRelatedVectorstores />
			<div className="h-full flex flex-col">
				<DataPreparationHeader />
				<div className="mt-8 w-full flex flex-col flex-1">
					<div className="w-full flex justify-between items-center">
						<TabTitle>Files details</TabTitle>
						<Button onClick={() => setOpenUpload(true)} variant={"primary"}>
							Upload file{" "}
							<PlusIcon className="w-[18px] h-[18px]" color="#fff" />
						</Button>
					</div>
					{loadingFiles || validatingFiles ? (
						<div className="mt-6 flex flex-col gap-4">
							<TabHeader>
								<TabHeader.SectionLeft>
									<SearchInput />
								</TabHeader.SectionLeft>
								<TabHeader.SectionRight>
									<div className="flex flex-col gap-2">
										<FilterButton /> <FilterTag>AI Agent</FilterTag>
									</div>
								</TabHeader.SectionRight>
							</TabHeader>
							<div className="flex flex-col flex-1">
								<FilesTabularSkeleton rows={10} />
							</div>
						</div>
					) : empty ? (
						<div className="relative w-full min-h-[500px]">
							<FilesEmpty />
						</div>
					) : (
						<div className="mt-6 flex flex-col gap-4 flex-1">
							<TabHeader>
								<TabHeader.SectionLeft>
									<SearchInput />
								</TabHeader.SectionLeft>
								<TabHeader.SectionRight>
									{" "}
									<div className="flex flex-col gap-2">
										<FilterButton /> <FilterTag>AI Agent</FilterTag>
									</div>
								</TabHeader.SectionRight>
							</TabHeader>
							<div className="flex flex-col flex-1">
								<FilesTabularView files={files?.items || []} />{" "}
							</div>
							<Paginate
								limit={limit}
								offset={offset}
								total={files?.total || 0}
							/>
						</div>
					)}
				</div>
			</div>
		</>
	);
}
