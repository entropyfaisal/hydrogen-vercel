import { useAtom } from "jotai";
import { PlusIcon } from "lucide-react";
import React from "react";
import { FilterButton } from "@/components/shared/ui/filter-button";
import TabHeader from "@/components/tabs/tabs-header";
import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/ui/search-input";
import { OpenUploadFileAtom } from "@/lib/atoms";

export const FilesHeader = () => {
	const [_openUploadFile, setOpenUploadFile] =
		useAtom<boolean>(OpenUploadFileAtom);
	return (
		<div className="flex flex-col gap-6">
			<div className="flex justify-between w-full items-center">
				<h1 className="font-size-xl font-semibold">Related files</h1>
				<Button
					onClick={() => setOpenUploadFile(true)}
					className="h-8"
					variant={"primary"}
				>
					Add file <PlusIcon className="w-4 h-4" />
				</Button>
			</div>
			<TabHeader>
				<TabHeader.SectionLeft>
					<SearchInput />
				</TabHeader.SectionLeft>

				<TabHeader.SectionRight>
					<FilterButton />
				</TabHeader.SectionRight>
			</TabHeader>
		</div>
	);
};
