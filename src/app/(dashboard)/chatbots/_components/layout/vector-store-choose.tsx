"use client";

import React, { useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import useSWR from "swr";
import { InputWrapper } from "@/components/shared/ui/input-wrapper";
import { TagInput } from "@/components/shared/ui/tag-input";
import { Label } from "@/components/ui/label";
import { apiClient } from "@/lib/axios";
import type { vectorStore } from "@/lib/types";
import { PaginationWithoutParams } from "../ui/pagination";
import { SelectVectorstoreCard } from "../ui/select-vectorstore-card";
import { SkeletonSelectVectorstore } from "../ui/select-vectorstore-skeleton";

export const ChooseVectorStore = () => {
	const limit = 9;
	const [page, setPage] = useState(1);
	const offset = (page - 1) * limit;

	const { control, setValue } = useFormContext();

	// FIX: pagination included in key
	const { data, error, isLoading, isValidating } = useSWR(
		["knowledge_bases", page],
		() =>
			apiClient
				.get(`/knowledge_bases?limit=${limit}&offset=${offset}`)
				.then((res) => res.data),
		{
			revalidateOnFocus: false,
			revalidateOnReconnect: false,
		},
	);

	const [tags, setTags] = useState<string[]>([]);

	return (
		<div className="flex flex-col gap-6">
			<span>
				<h2 className="font-size-2xl font-semibold">Vector stores</h2>
				<p className="font-medium font-size-md mt-2">
					Select one or more vector stores
				</p>
			</span>

			{isLoading || isValidating ? (
				<SkeletonSelectVectorstore />
			) : (
				<>
					{/* Controller handles the array cleanly */}
					<Controller
						control={control}
						name="knowledge_base_ids"
						render={({ field: { value = [], onChange } }) => {
							const selectedIds = Array.isArray(value) ? value : [];

							const toggle = (id: number, tagsFn: string[]) => {
								if (selectedIds.includes(id)) {
									onChange(selectedIds.filter((x) => x !== id));
								} else {
									onChange([...selectedIds, id]);
									const uniqueTags = tagsFn.filter(
										(tag) => !tags.includes(tag),
									);
									setTags((prev) => [...prev, ...uniqueTags]);
									setValue("tags", [...tags, ...uniqueTags]);
								}
							};

							return (
								<div className="@container">
									<div className="grid @[400px]:grid-cols-2 @[900px]:grid-cols-3 gap-4">
										{data?.items?.map((store: vectorStore) => (
											<SelectVectorstoreCard
												key={store.id}
												id={store.id}
												title={store.title}
												tags={store.tags}
												isSelected={selectedIds.includes(store.id)}
												onToggle={() => toggle(store.id, store.tags)}
											/>
										))}
									</div>
								</div>
							);
						}}
					/>

					<PaginationWithoutParams
						limit={limit}
						offset={offset}
						total={data?.total}
						currentPage={page}
						setCurrentPage={setPage}
					/>
				</>
			)}

			<InputWrapper>
				<Label className="font-size-md font-medium">Tags</Label>
				<TagInput tags={tags} setTags={setTags} maxTags={6} />
			</InputWrapper>
		</div>
	);
};
