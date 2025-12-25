"use client";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { TrashIcon, VectorStoreIcon } from "@/components/ui/icons";
import type { vectorStore } from "@/lib/types";
import { useVectorStore } from "../../../_hooks/useVectorstore";

export const VectorstoreDisplay = ({
	vectorstore,
}: {
	vectorstore: vectorStore;
}) => {
	const { deleteVectorstore } = useVectorStore();

	return (
		<div className="w-full rounded-radius-md bg-backgrounds-medium p-10">
			<div className="flex justify-between items-center">
				<div className="flex items-center gap-4">
					<div className=" aspect-square rounded-full bg-status-subtle-green p-5">
						<VectorStoreIcon
							className="w-10 h-10"
							color="var(--primary-green-normal)"
						/>
					</div>

					<div className="flex flex-col">
						<h1 className="font-semibold font-size-xl">{vectorstore.title}</h1>
						<div className="mt-2 flex flex-col gap-2.5">
							<p className="font-size-sm font-normal text-text-sub-text">
								{vectorstore?.description
									? vectorstore.description
									: "No description..."}
							</p>
							<div className="flex flex-row gap-2">
								{vectorstore.tags.map((tag, i) => (
									<Badge key={i} variant={"blue"}>
										{tag}
									</Badge>
								))}
							</div>
						</div>
					</div>
				</div>
				<div className="flex gap-5">
					<TrashIcon
						className="w-4 h-4 cursor-pointer"
						onClick={() => {
							deleteVectorstore(vectorstore.id);
						}}
					/>
				</div>
			</div>
		</div>
	);
};
