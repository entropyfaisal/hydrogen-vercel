import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const SelectModelCardSkeleton = () => {
	return (
		<div className="border border-borders-sub-light rounded-lg p-6 flex justify-between items-center animate-pulse">
			{/* Left side: model avatar + text */}
			<div className="flex gap-2 items-center">
				{/* Circular avatar */}
				<Skeleton className="h-12 w-12 rounded-full" />
				<div className="grid gap-2">
					<Skeleton className="h-4 w-[100px] rounded-md" /> {/* Model name */}
					<Skeleton className="h-3 w-[80px] rounded-md" /> {/* Provider */}
				</div>
			</div>

			{/* Right side: checkbox */}
			<Skeleton className="h-5 w-5 rounded-full" />
		</div>
	);
};

export const SkeletonSelectModel = () => {
	return (
		<div className="grid grid-cols-3 gap-4">
			{Array.from({ length: 9 }).map((_, index) => (
				<SelectModelCardSkeleton key={index} />
			))}
		</div>
	);
};
