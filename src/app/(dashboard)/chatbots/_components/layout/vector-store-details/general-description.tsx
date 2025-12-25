import React from "react";
import { useSingleVectorStore } from "@/app/(dashboard)/data-preparation/vector-store/[vectorstoreId]/_hooks/vectorstore";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export const VectorStoreGeneralDescription = ({ id }: { id: number }) => {
	const { vectorStore, isLoading } = useSingleVectorStore({
		vectorstoreId: id,
	});
	return (
		<>
			{!isLoading ? (
				<div className="flex flex-col gap-4">
					<span className="grid gap-2">
						<h1 className="font-size-xl font-semibold">{vectorStore?.title}</h1>
						<p className="font-size-sm text-[#2D2D2D]">
							{vectorStore?.description}
						</p>
					</span>
					<div className="flex gap-3">
						<Badge variant={"blue"}>Advanced Chatbot</Badge>
						<Badge variant={"green"}>AI Agent</Badge>
					</div>
				</div>
			) : (
				<div className="flex flex-col gap-4">
					<span className="grid gap-2">
						<Skeleton className="h-7 w-3/4" />

						<div className="font-size-sm">
							<Skeleton className="h-4 w-full mb-1" />
							<Skeleton className="h-4 w-11/12" />
						</div>
					</span>

					<div className="flex gap-3">
						<Skeleton className="h-6 w-32 rounded-full" />
						<Skeleton className="h-6 w-24 rounded-full" />
					</div>
				</div>
			)}
		</>
	);
};
