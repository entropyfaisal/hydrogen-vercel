"use client";
import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { providerMap } from "../../_lib/types";

interface Props {
	id: number;
	name: string;
	provider: number;
	isSelected: boolean;
	onToggle: () => void;
}

export const SelectModelCard = ({
	id,
	name,
	provider,
	isSelected,
	onToggle,
}: Props) => {
	const modelName =
		name
			.split("/")
			.pop()
			?.replace(/-/g, " ")
			.replace(/\b\w/g, (c) => c.toUpperCase()) ?? "";

	return (
		<div
			className={`border rounded-lg p-6 flex justify-between relative cursor-pointer transition-all ${
				isSelected ? "border-primary-green-normal" : "border-borders-sub-light"
			}`}
		>
			<div className="absolute inset-0 z-10" onClick={onToggle} />
			<div className="flex gap-2 items-center">
				<div className="h-12 w-12 rounded-full border border-borders-sub-light" />
				<span className="grid gap-1">
					<h2 className="font-size-xs font-semibold">{modelName}</h2>
					<p className="font-size-xs text-text-sub-text-dark font-normal">
						Hosted by {providerMap[provider]}
					</p>
				</span>
			</div>

			<Checkbox
				checked={isSelected}
				onClick={(e) => e.stopPropagation()} // prevent double toggle
				className="rounded-full h-5 w-5 bg-backgrounds-medium border border-borders-main-light pointer-events-none"
			/>
		</div>
	);
};
