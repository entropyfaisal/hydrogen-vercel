import { atom } from "jotai";
import type { ChatbotType } from "@/app/(dashboard)/chatbots/_lib/types";

export const OpenUploadFileAtom = atom<boolean>(false);
export const OpenFileRelatedVectorstoresAtom = atom<boolean>(false);
export const OpenedFileAtom = atom<number>(-1);
export const modelDraftAtom = atom<ChatbotType>({
	title: "",
	description: "",
	tags: [],
	model_id: 0, // instead of null
	knowledge_base_ids: [],
	requires_login: 0, // instead of null
	prompt: "",
});
