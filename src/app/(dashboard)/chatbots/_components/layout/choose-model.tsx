"use client";
import React, { useMemo, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import useSWR from "swr";
import { InputWrapper } from "@/components/shared/ui/input-wrapper";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { apiClient } from "@/lib/axios";
import { type ModelType, providerMap } from "../../_lib/types";
import { PaginationWithoutParams } from "../ui/pagination";
import { SelectModelCard } from "../ui/select-model-card";
import { SkeletonSelectModel } from "../ui/select-model-skeleton";

export const ChooseModel = () => {
	const limit = 9;
	const [page, setPage] = useState<number>(1);
	const offset = (page - 1) * limit;

	const { control, register } = useFormContext();

	const {
		data: rawData,
		isLoading,
		isValidating,
	} = useSWR(
		["list_models", page],
		() =>
			apiClient
				.get(`/models?limit=${limit}&offset=${offset}`)
				.then((res) => res.data)
				.catch((e) => console.error(e)),
		{
			revalidateOnFocus: false,
			revalidateOnReconnect: false,
		},
	);

	const models = useMemo(() => rawData?.items || [], [rawData?.items]);

	return (
		<div className="flex flex-col gap-6">
			<span>
				<h1 className="font-size-2xl font-semibold">Model</h1>
				<p className="mt-2 font-size-md font-medium">
					Select the model that should power your assistant
				</p>
			</span>

			{(isLoading || isValidating) && <SkeletonSelectModel />}
			<Controller
				control={control}
				name="model_id"
				render={({ field: { value, onChange } }) => (
					<div className="grid grid-cols-3 gap-4">
						{models.map((model: ModelType) => (
							<SelectModelCard
								key={model.id}
								id={model.id}
								name={model.model_name}
								provider={model.provider_id}
								isSelected={value === model.id}
								onToggle={() => {
									// Only change if it's a different model
									if (value !== model.id) {
										onChange(model.id);
									}
								}}
							/>
						))}
					</div>
				)}
			/>
			<PaginationWithoutParams
				limit={limit}
				offset={offset}
				total={rawData?.total}
				currentPage={page}
				setCurrentPage={setPage}
			/>

			<InputWrapper>
				<Label className="font-size-md font-medium">System Prompt</Label>
				<Textarea
					{...register("prompt")}
					rows={3}
					placeholder="Enter text..."
				/>
				<p className="font-size-sm font-normal">
					This text defines the behavior of the model (role: system).
				</p>
			</InputWrapper>
		</div>
	);
};
