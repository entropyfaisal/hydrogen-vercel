import { off } from "node:process";
import type React from "react";

export type menuItem = {
	item: string;
	icon: React.FC;
	title: string;
};

export type vectorStore = {
	id: number;
	title: string;
	description: string;
	tags: string[];
	status: number;
};

export interface FileResponse {
	id: number;
	title: string;
	description: string;
	tags: string[];
	extension: string;
	email: string;
	created_at: string; // ISO date string
	updated_at: string; // ISO date string
	status: number;
}

export interface KnowledgebaseFileItem {
	file: FileResponse;
	status: number;
}
export interface KnowledgebaseFilesResponse {
	items: KnowledgebaseFileItem[];
	total: number;
	offset: number;
	limit: number;
}

export type filesResponse = {
	items: FileResponse[];
	total: number;
	offset: number;
	limit: number;
};

export type RelatedChatbotType = {
	id: number;
	title: string;
	description: string;
	tags: string[];
	status: number;
};

export type Chatbot = {
	id: number;
	title: string;
	description: string;
	tags: string[];
	status: number;
	icon: string;
	createdBy: string;
};

export type ListChatbotResponse = {
	items: Chatbot[];
	total: number;
	offset: number;
	limit: number;
};

export type ItemVectorstoreRelatedFile = {
	file: FileResponse;
	status: number;
};

export type ListVectorstoreRelatedFilesResonse = {
	items: ItemVectorstoreRelatedFile[];
	total: number;
	offset: number;
	limit: number;
};

export type RelatedChatbot = {
	id: number;
	title: string;
	description: string;
	tags: string[];
	logo: string;
	status: number;
	created_by: number;
	created_by_email: string;
};

export type ListRelatedChatbotsResponse = {
	items: RelatedChatbot[];
	total: number;
	offset: number;
	limit: number;
};

export type RelatedVectorStore = {
	id: number;
	title: string;
	description: string;
	tags: string[];
	status: number;
	status_message: string;
};

export type ListFileRelatedVectorStoreResponse = {
	items: RelatedVectorStore[];
	total: number;
	limit: number;
	offset: number;
};

export type GetChatbotResponse = RelatedChatbot;
