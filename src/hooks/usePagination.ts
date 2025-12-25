import { useSearchParams } from "next/navigation";
import React from "react";

export const usePagination = ({ limit }: { limit: number }) => {
	const searchParams = useSearchParams();
	const page = Number(searchParams.get("page")) || 1;
	const offset = (page - 1) * limit;

	return { offset, limit };
};
