import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const VectorStoreCardSkeleton = () => {
	return (
		<div className="p-8 border border-borders-sub-light rounded-radius-md h-56 relative">
			<div className="grid gap-4">
				<div className="flex items-center gap-4">
					<Skeleton className="w-8 h-8 rounded" />
					<Skeleton className="h-6 w-48" />
				</div>

				<div className="space-y-2">
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-full" />
					<Skeleton className="h-4 w-3/4" />
				</div>

				<div className="flex gap-1 absolute bottom-8">
					<Skeleton className="h-6 w-16 rounded-full" />
					<Skeleton className="h-6 w-20 rounded-full" />
					<Skeleton className="h-6 w-14 rounded-full" />
				</div>
			</div>
		</div>
	);
};
