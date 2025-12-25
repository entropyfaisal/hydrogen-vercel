import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const SkeletonChatbotDisplayCard = () => {
	return (
		<div className="bg-backgrounds-medium p-10 rounded-radius-md flex gap-4">
			<div className="flex w-full gap-4">
				<div className="flex items-start">
					<Skeleton className="w-[76px] h-[76px] rounded-full" />
				</div>

				<div className="flex flex-col gap-2.5 flex-1">
					<div className="flex items-center gap-6">
						<Skeleton className="h-7 w-48" />
						<Skeleton className="h-6 w-20 rounded-full" />
					</div>

					<div className="space-y-2">
						<Skeleton className="h-4 w-full" />
						<Skeleton className="h-4 w-3/4" />
					</div>

					<div className="flex gap-3 items-center">
						<div className="flex gap-1 items-center">
							<Skeleton className="w-4 h-4 rounded" />
							<Skeleton className="h-4 w-32" />
						</div>

						<div className="flex gap-1 items-center">
							<Skeleton className="w-4 h-4 rounded" />
							<Skeleton className="h-4 w-24" />
						</div>
					</div>
				</div>
			</div>

			<div className="flex items-center gap-2">
				<Skeleton className="h-8 w-28 rounded-radius-md" />
			</div>
		</div>
	);
};
