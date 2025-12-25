import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const SkeletonRelatedFiles = () => {
	const skeletonItems = Array.from({ length: 5 });

	return (
		<div className="p-5 border border-borders-sub-light rounded-2xl h-full flex flex-col gap-2 overflow-y-scroll">
			{skeletonItems.map((_, index) => (
				<div key={index} className="flex gap-2 items-center">
					{/* Icon skeleton */}
					<Skeleton className="w-5 h-5 rounded-full" />

					{/* Text skeleton */}
					<div className="grid text-start flex-1">
						{/* Title skeleton */}
						<Skeleton className="h-4 w-32 rounded-md" />

						{/* Subtitle skeleton */}
						<Skeleton className="h-3 w-48 rounded-md mt-1" />
					</div>
				</div>
			))}
		</div>
	);
};
