import { useAtom } from "jotai";
import { XIcon } from "lucide-react";
import React from "react";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader } from "@/components/ui/dialog";
import { SearchInput } from "@/components/ui/search-input";
import { useRelatedVectorstores } from "@/hooks/files/useRelatedVectorstores";
import { OpenedFileAtom, OpenFileRelatedVectorstoresAtom } from "@/lib/atoms";
import type { RelatedVectorStore } from "@/lib/types";
import { VectorStoreCard } from "../../../../_components/ui/vector-store-card";

export const FilesRelatedVectorstores = () => {
	const [open, setOpen] = useAtom<boolean>(OpenFileRelatedVectorstoresAtom);
	const [openedFile] = useAtom<number>(OpenedFileAtom);

	const { relatedVectorStores, loadingRelatedVectorStores } =
		useRelatedVectorstores({ fileId: openedFile });
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className="max-w-[1200px] flex flex-col gap-4">
				<DialogHeader>
					<h1 className="font-size-xl font-medium">
						Used in multiple vector store
					</h1>
				</DialogHeader>

				<div className="flex flex-col gap-4">
					<div className="flex gap-2">
						<SearchInput /> <FilterButton />
					</div>
					<div className="flex gap-2">
						<Badge className="flex gap-1" variant={"secondary"}>
							PDF Document <XIcon className="w-3 text-icons-sub-light" />
						</Badge>
					</div>
				</div>

				<div className="@container">
					<div className="grid grid-cols-3">
						{relatedVectorStores?.map((vectorStore: RelatedVectorStore) => (
							<VectorStoreCard
								title={vectorStore.title}
								description={vectorStore.description}
								badges={vectorStore.tags}
								key={vectorStore.id}
							/>
						))}
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};
