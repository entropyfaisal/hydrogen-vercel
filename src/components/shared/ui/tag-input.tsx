import type React from "react";
import { SetStateAction, useEffect, useState } from "react";
import { type ZodError, ZodType } from "zod";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tag } from "./tag";

type TagInputProps = {
	tags: string[];
	setTags: React.Dispatch<React.SetStateAction<string[]>>;
	errors?: ZodError[];
	maxTags: number;
};

export const TagInput = ({ tags, setTags, errors, maxTags }: TagInputProps) => {
	var _results: any = null;

	const [max, setMax] = useState<boolean>(false);

	const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
		if (
			e.key === "Enter" &&
			e.currentTarget.value &&
			!tags.includes(e.currentTarget.value) &&
			tags.length < maxTags
		) {
			e.preventDefault();
			setTags([...tags, e.currentTarget.value]);
			e.currentTarget.value = "";
		} else if (tags.length === maxTags && e.key === "Enter") {
			e.preventDefault();
			setMax(true);
		}
	};

	useEffect(() => {
		if (tags.length < maxTags) setMax(false);
	}, [tags, maxTags]);
	return (
		<>
			<div
				className={`rounded-radius-md border border-borders-sub-light ${
					max && "border-red-600"
				}  p-2`}
			>
				<div className="flex flex-wrap gap-1">
					{tags.map((tag, index) => (
						<Tag name={tag} setTags={setTags} key={index} />
					))}
				</div>
				<input
					type="text"
					className="border-0 ring-0 outline-0 focus:outline-0 outline-none focus:outline-none focus:ring-0 focus:border-0 mt-1"
					placeholder="Enter text..."
					onKeyDown={handleKeyDown}
				/>
			</div>
			{max && (
				<p className="font-size-xs  flex gap-2">
					<span className="text-red-600">*</span>A maximum of 5 tags can be
					assigned to each vector store
				</p>
			)}
		</>
	);
};
