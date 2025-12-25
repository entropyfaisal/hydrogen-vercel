"use client";

import { url } from "node:inspector";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import useSWR from "swr";
import { it } from "zod/v4/locales";
import { Paginate } from "@/components/shared/layout/pagination";
import { TabMenu } from "@/components/shared/layout/tab-menu";
import { FilterButton } from "@/components/shared/ui/filter-button";
import { FilterTag } from "@/components/shared/ui/filter-tag";
import TabHeader from "@/components/tabs/tabs-header";
import { Button } from "@/components/ui/button";
import { FileIcon, VectorStoreIcon } from "@/components/ui/icons";
import { SearchInput } from "@/components/ui/search-input";
import { TabTitle } from "@/components/ui/typography";
import { apiClient } from "@/lib/axios";
import { menuItem } from "@/lib/types";
import { ChatbotCardSkeleton } from "../../insights/_components/chatbot-card-skeleton";
import { DataPreparationHeader } from "../_components/data-preparation-header";
import { CreateVectorStore } from "./_components/layout/create-vector-store";
import { VectorStoreEmpty } from "./_components/layout/vector-store-emtpy";
import { VectorStoreCardSkeleton } from "./_components/ui/skeleton-vector-store-card";
import { VectorStoreCard } from "./_components/ui/vector-store-card";

export default function DataPreparationVectorStore({
	searchParams,
}: {
	searchParams: { page: string };
}) {
	const { data, error, isLoading, isValidating } = useSWR(
		`list_knowledge_bases`,
		() =>
			apiClient
				.get(`/knowledge_bases?limit=${limit}&offset=${offset}`)
				.then((res) => res.data)
				.catch((e) => console.error(e)),
	);

	const limit = 6;
	const totalPages: number = Math.ceil(data?.total / limit);
	const pageInitial: number =
		(!(Number(searchParams?.page) > totalPages) &&
			Number(searchParams?.page)) ||
		1;
	const [page, _setPage] = useState<number>(pageInitial);

	const offset = (page - 1) * limit;

	const [empty, setEmpty] = useState<boolean>(data?.items?.length === 0);
	const [openCreate, setOpenCreate] = useState(false);
	console.log(data?.items?.length);

	useEffect(() => {
		setEmpty(data?.items?.length === 0);
	}, [data?.items?.length]);
	return (
		<>
			<DataPreparationHeader />
			<CreateVectorStore open={openCreate} setOpen={setOpenCreate} />
			<div className="mt-8 w-full flex flex-col flex-1">
				<div className="w-full flex items-center justify-between">
					<TabTitle>Vector store details</TabTitle>
					<Button
						variant={"primary"}
						onClick={() => {
							setOpenCreate(!openCreate);
						}}
					>
						Create vector store <VectorStoreIcon color="#fff" />
					</Button>
				</div>
				<TabHeader>
					<TabHeader.SectionLeft className="flex flex-col gap-6">
						<SearchInput />
					</TabHeader.SectionLeft>
					<TabHeader.SectionRight className="flex flex-col gap-2 justify-end h-full">
						<div className="ml-auto">
							<FilterButton>Filter</FilterButton>
						</div>
						<div className="flex flex-wrap gap-2">
							<FilterTag>OpenAI</FilterTag>
							<FilterTag>Anthropik</FilterTag> <FilterTag>OpenAI</FilterTag>
						</div>
					</TabHeader.SectionRight>
				</TabHeader>
				{empty ? (
					<div className="relative w-full min-h-[500px]">
						<VectorStoreEmpty
							openCreate={openCreate}
							setOpenCreate={setOpenCreate}
						/>
					</div>
				) : (
					<Suspense>
						<div className="flex flex-col flex-1 justify-between">
							<div className="@container mt-4">
								<div className="grid gap-4 @[400px]:grid-cols-2 @[800px]:grid-cols-3">
									{isLoading || isValidating
										? Array.from({ length: 6 }).map((_, index) => (
												<VectorStoreCardSkeleton key={index} />
											))
										: data?.items?.map((item: any) => (
												<Link
													href={`/data-preparation/vector-store/${item.id}/files`}
												>
													<VectorStoreCard
														title={item.title}
														description={item.description}
														badges={item.tags}
													/>
												</Link>
											))}
								</div>
							</div>

							<Paginate
								className="justify-start mt-4"
								limit={limit}
								offset={offset}
								total={data?.total}
							/>
						</div>
					</Suspense>
				)}
			</div>
		</>
	);
}
