import type React from "react";
import { Skeleton } from "@/components/ui/skeleton";

// VectorstoreDisplay.skeleton.tsx
// Skeleton version of VectorstoreDisplay using the official shadcn Skeleton component.

type Props = {
	/** Number of small lines to show in the description area */
	lines?: number;
};

export const VectorstoreDisplaySkeleton: React.FC<Props> = ({ lines = 2 }) => {
	return (
		<div className="w-full rounded-radius-md bg-backgrounds-medium p-10">
			<div className="flex justify-between items-center">
				<div className="flex items-center gap-4">
					{/* Icon container */}
					<div className="aspect-square rounded-full p-5">
						<Skeleton className="w-10 h-10 rounded-full" />
					</div>

					<div className="flex flex-col w-full">
						{/* Title skeleton */}
						<Skeleton className="h-6 w-48 rounded-md" />

						<div className="mt-2 flex flex-col gap-2.5">
							{/* Description lines */}
							<div className="space-y-2">
								{Array.from({ length: lines }).map((_, i) => (
									<Skeleton
										key={i}
										className={`h-3 rounded-md ${
											i === lines - 1 ? "w-3/4" : "w-full"
										}`}
									/>
								))}
							</div>

							{/* Tags */}
							<div className="flex flex-row gap-2 mt-2">
								<Skeleton className="h-6 w-16 rounded-full" />
								<Skeleton className="h-6 w-12 rounded-full" />
								<Skeleton className="h-6 w-20 rounded-full" />
							</div>
						</div>
					</div>
				</div>

				{/* Trash icon */}
				<div className="flex gap-5">
					<Skeleton className="w-5 h-5 rounded" />
				</div>
			</div>
		</div>
	);
};

export default VectorstoreDisplaySkeleton;
