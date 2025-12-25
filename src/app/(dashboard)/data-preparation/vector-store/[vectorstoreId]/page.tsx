"use client";
import { useRouter } from "next/navigation";
import React from "react";
import useSWR from "swr";
import { TabMenu } from "@/components/shared/layout/tab-menu";
import { AnalyticIcon, ChatbotIcon, FileIcon } from "@/components/ui/icons";
import { apiClient } from "@/lib/axios";
import { menuItem } from "@/lib/types";
import { VectorstoreDisplay } from "./_components/ui/vectorstore-display";
import { useSingleVectorStore } from "./_hooks/vectorstore";

export default function VectorStorePage({
	params,
}: {
	params: { vectorstoreId: string };
}) {
	const { vectorstoreId } = params;
	const _id = Number(vectorstoreId);

	const router = useRouter();
	router.push(`/data-preparation/vector-store/${vectorstoreId}/files`);
}
