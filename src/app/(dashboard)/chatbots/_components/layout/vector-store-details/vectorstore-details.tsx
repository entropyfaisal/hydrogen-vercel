import React from "react";
import { useSingleVectorStore } from "@/app/(dashboard)/data-preparation/vector-store/[vectorstoreId]/_hooks/vectorstore";
import { Badge } from "@/components/ui/badge";
import { VectorStoreIcon } from "@/components/ui/icons";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { VectorStoreGeneralDescription } from "./general-description";
import { VectorStoreRelatedChatbots } from "./related-chatbots";
import { VectorStoreRelatedFiles } from "./related-files";

export const VectorStoreDetails = ({ id }: { id: number }) => {
	return (
		<div className="flex flex-col gap-8 p-8 h-full">
			<div className="flex gap-4 items-center">
				<div className="aspect-square bg-[#266E2626]/15 rounded-full p-5 ">
					<VectorStoreIcon
						className="w-8 h-8"
						color="var(--primary-green-normal)"
					/>
				</div>
				<VectorStoreGeneralDescription id={id} />
			</div>
			<Separator orientation="horizontal" />
			<div className="grid grid-rows-2 h-full gap-8">
				<VectorStoreRelatedFiles id={id} />
				<VectorStoreRelatedChatbots id={id} />
			</div>
		</div>
	);
};
