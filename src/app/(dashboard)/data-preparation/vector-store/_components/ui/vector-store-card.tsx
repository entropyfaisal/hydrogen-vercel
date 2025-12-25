import React from "react";
import { Badge } from "@/components/ui/badge";
import { VectorStoreIcon } from "@/components/ui/icons";

export const VectorStoreCard = ({
	title,
	description,
	badges,
}: {
	title: string;
	description: string;
	badges: string[];
}) => {
	return (
		<div className="p-8 border border-borders-sub-light rounded-radius-md cursor-pointer hover:bg-zinc-50/50 h-56 relative">
			<div className="grid gap-4">
				<div className="flex items-center gap-4">
					<VectorStoreIcon className="w-8 h-8" />{" "}
					<h2 className="font-size-xl font-medium">{title}</h2>
				</div>

				<div>
					<p className="font-size-md font-normal text-text-sub-text line-clamp-3 text-ellipsis">
						{description}
					</p>
				</div>

				<div className="flex gap-1 overflow-hidden absolute bottom-8">
					{badges.map((badge, index) => (
						<Badge key={index} variant={"blue"}>
							{badge}
						</Badge>
					))}
				</div>
			</div>
		</div>
	);
};
