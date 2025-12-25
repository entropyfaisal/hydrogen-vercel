"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

export default function page({
	searchParams,
}: {
	searchParams: { tab: string };
}) {
	const tab = searchParams.tab;

	const router = useRouter();

	if (tab === "vector-store") {
		return router.push("/data-preparation/vector-store");
	} else if (tab === "files") {
		return router.push("/data-preparation/vector-store");
	} else {
		return router.push("/data-preparation/vector-store");
	}
}
