"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type React from "react";
import { type SetStateAction, useEffect, useMemo } from "react";
import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from "@/components/ui/pagination";

export const PaginationWithoutParams = ({
	limit,
	offset,
	total,
	className,
	currentPage,
	setCurrentPage,
}: {
	limit: number;
	offset: number;
	total: number;
	currentPage: number;
	setCurrentPage: React.Dispatch<SetStateAction<number>>;
	className?: string;
}) => {
	const totalPages = Math.max(1, Math.ceil(total / limit));
	const currentPageNumber = currentPage || 1;

	// dynamic pagination range with ellipsis for 2+ jumps
	const paginationRange = useMemo(() => {
		const range: Array<number | "..."> = [];
		const delta = 1; // show 1 page before and after current

		// Always show first page
		range.push(1);

		// Left ellipsis
		if (currentPageNumber - delta > 2) range.push("...");

		// Middle range
		const start = Math.max(2, currentPageNumber - delta);
		const end = Math.min(totalPages - 1, currentPageNumber + delta);
		for (let i = start; i <= end; i++) range.push(i);

		// Right ellipsis
		if (currentPageNumber + delta < totalPages - 1) range.push("...");

		// Always show last page if more than one
		if (totalPages > 1) range.push(totalPages);

		return range;
	}, [currentPageNumber, totalPages]);

	useEffect(() => {
		if (currentPageNumber > totalPages) console.log("exceeded");
	}, [currentPageNumber, totalPages]);

	return (
		<div className={`w-full flex justify-between items-center ${className}`}>
			<Pagination className="justify-start">
				<PaginationContent>
					{/* previous button */}
					<PaginationItem>
						<PaginationPrevious
							className="text-md text-primary-green-normal cursor-pointer"
							onClick={() => setCurrentPage(Math.max(1, currentPageNumber - 1))}
						/>
					</PaginationItem>

					{/* page links with ellipsis */}
					{paginationRange.map((item, index) =>
						item === "..." ? (
							<PaginationEllipsis key={`ellipsis-${index}`} />
						) : (
							<PaginationItem key={item}>
								<PaginationLink
									onClick={() => setCurrentPage(item)}
									className={
										currentPageNumber === item
											? "bg-status-green/10 text-primary-green-normal rounded-full cursor-pointer"
											: " cursor-pointer"
									}
								>
									{item}
								</PaginationLink>
							</PaginationItem>
						),
					)}

					{/* next button */}
					<PaginationItem>
						<PaginationNext
							className="text-md text-primary-green-normal cursor-pointer"
							onClick={() =>
								setCurrentPage(Math.min(totalPages, currentPageNumber + 1))
							}
						/>
					</PaginationItem>
				</PaginationContent>
			</Pagination>

			<div className="w-full h-full justify-end flex text-text-sub-text-light">
				Showing {offset + 1}-
				{currentPageNumber * limit > total ? total : currentPageNumber * limit}{" "}
				of {total}
			</div>
		</div>
	);
};
