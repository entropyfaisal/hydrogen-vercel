import React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { PaginationWithoutParams } from "./pagination";

const SelectVectorstoreCardSkeleton = () => {
	return (
		<div className="border border-borders-sub-light rounded-lg p-5 flex flex-col gap-4 animate-pulse">
			{/* Top row: icon + title + checkbox */}
			<div className="flex justify-between items-center">
				<div className="flex items-center gap-2">
					<Skeleton className="h-6 w-6 rounded-full" />
					<Skeleton className="h-5 w-[120px] rounded-md" />
				</div>
				<Skeleton className="h-5 w-5 rounded-md" />
			</div>

			{/* Bottom row: tags + details */}
			<div className="flex items-center justify-between">
				<div className="flex w-1/2 gap-2">
					<Skeleton className="h-5 w-16 rounded-full" />
					<Skeleton className="h-5 w-12 rounded-full" />
					<Skeleton className="h-5 w-20 rounded-full" />
				</div>
				<Skeleton className="h-4 w-20 rounded-md" />
			</div>
		</div>
	);
};

export const SkeletonSelectVectorstore = () => {
	return (
		<div className="grid grid-cols-3 gap-4">
			{Array.from({ length: 9 }).map((_, index) => (
				<SelectVectorstoreCardSkeleton key={index} />
			))}
		</div>
	);
};
