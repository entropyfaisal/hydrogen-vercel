import z from "zod";

export const ChatbotSchema = z.object({
	title: z.string().min(1, "Title is required"),
	description: z.string().min(1, "Description is required"),
	tags: z.array(z.string()).nonempty(),
	model_id: z.number().int().nonnegative(),
	knowledge_base_ids: z.array(z.number().int().nonnegative()).nonempty(),
	// requires_login in your example is 0/1. Keep numeric but allow 0/1 only.
	requires_login: z.union([z.literal(0), z.literal(1)]),
	prompt: z.string().min(1, "Prompt is required"),
});

export type ChatbotType = z.infer<typeof ChatbotSchema>;

export type ModelType = {
	id: number;
	model_name: string;
	provider_id: number;
	url: string;
};

export const providerMap: Record<number, string> = {
	1: "Groq",
	2: "Anthropic",
	3: "OpenAI",
	4: "Hyperbolic",
};
