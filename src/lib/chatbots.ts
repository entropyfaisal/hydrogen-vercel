import { ChatbotIcon } from "@/components/ui/icons";
import type { Chatbot } from "./types";

export type ChatbotItem = {
	id: number;
	title: string;
	role: "AI_Agent" | "Advanced";
	description: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	createdBy: string;
	createdAt: Date;
};

export const chatbotBadgeVariant: Record<
	ChatbotItem["role"],
	"blue" | "green"
> = {
	AI_Agent: "blue",
	Advanced: "green",
};

export const chatbotBadgeLabel: Record<ChatbotItem["role"], string> = {
	AI_Agent: "AI Agent",
	Advanced: "Advanced chatbot",
};

export const chatbots: Chatbot[] = [
	{
		id: 1,
		title: "ChatbotAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Designed to interact with users in natural conversations and provide relevant answers.",
		createdBy: "chatbotai@example.com",
		createdAt: new Date("2023-02-15"),
	},
	{
		id: 2,
		title: "DataBot",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Processes and cleans raw datasets for analysis, ensuring data is structured and reliable.",
		createdBy: "databot@example.com",
		createdAt: new Date("2023-05-10"),
	},
	{
		id: 3,
		title: "InsightAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Generates business insights and trends by analyzing patterns in real-time data.",
		createdBy: "insightai@example.com",
		createdAt: new Date("2023-07-22"),
	},
	{
		id: 4,
		title: "VisionBot",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Specializes in computer vision tasks like object detection, image tagging, and recognition.",
		createdBy: "visionbot@example.com",
		createdAt: new Date("2023-09-03"),
	},
	{
		id: 5,
		title: "LangChainAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Expert in handling multi-step conversations and providing contextual answers.",
		createdBy: "langchainai@example.com",
		createdAt: new Date("2023-11-18"),
	},
	{
		id: 6,
		title: "PredictorX",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Forecasts outcomes and future events using predictive analytics and ML models.",
		createdBy: "predictorx@example.com",
		createdAt: new Date("2024-01-05"),
	},
	{
		id: 7,
		title: "SupportGenie",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Acts as a virtual support agent, handling FAQs and assisting customers automatically.",
		createdBy: "supportgenie@example.com",
		createdAt: new Date("2024-02-14"),
	},
	{
		id: 8,
		title: "AutoBot",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Automates repetitive workflows and optimizes processes for efficiency.",
		createdBy: "autobot@example.com",
		createdAt: new Date("2024-03-09"),
	},
	{
		id: 9,
		title: "HealthAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Provides medical knowledge assistance, symptom tracking, and wellness advice.",
		createdBy: "healthai@example.com",
		createdAt: new Date("2024-04-21"),
	},
	{
		id: 10,
		title: "FinanceBot",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Analyzes financial transactions, trends, and investment opportunities.",
		createdBy: "financebot@example.com",
		createdAt: new Date("2024-05-30"),
	},
	{
		id: 11,
		title: "TutorAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Acts as a personal tutor, answering educational questions and explaining concepts.",
		createdBy: "tutorai@example.com",
		createdAt: new Date("2024-06-12"),
	},
	{
		id: 12,
		title: "TravelMate",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Assists users in planning trips, booking tickets, and recommending destinations.",
		createdBy: "travelmate@example.com",
		createdAt: new Date("2024-07-01"),
	},
	{
		id: 13,
		title: "ShopHelper",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Guides users in e-commerce platforms, suggesting products based on preferences.",
		createdBy: "shophelper@example.com",
		createdAt: new Date("2024-07-15"),
	},
	{
		id: 14,
		title: "NewsBot",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Collects, summarizes, and delivers the latest news across different industries.",
		createdBy: "newsbot@example.com",
		createdAt: new Date("2024-08-03"),
	},
	{
		id: 15,
		title: "CreativeAI",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Generates creative text, stories, and content tailored to user prompts.",
		createdBy: "creativeai@example.com",
		createdAt: new Date("2024-08-20"),
	},
	{
		id: 16,
		title: "TaskMaster",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Helps manage daily tasks, reminders, and productivity tracking efficiently.",
		createdBy: "taskmaster@example.com",
		createdAt: new Date("2024-09-02"),
	},
	{
		id: 17,
		title: "LegalBot",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Provides legal information, contract insights, and compliance guidance.",
		createdBy: "legalbot@example.com",
		createdAt: new Date("2024-09-15"),
	},
	{
		id: 18,
		title: "WeatherAI",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Delivers accurate forecasts, climate analysis, and real-time weather alerts.",
		createdBy: "weatherai@example.com",
		createdAt: new Date("2024-09-22"),
	},
	{
		id: 19,
		title: "MusicGenie",
		role: "AI_Agent",
		icon: ChatbotIcon,
		description:
			"Creates personalized playlists, recommends songs, and analyzes music taste.",
		createdBy: "musicgenie@example.com",
		createdAt: new Date("2024-09-21"),
	},
	{
		id: 20,
		title: "GuardAI",
		role: "Advanced",
		icon: ChatbotIcon,
		description:
			"Monitors for security threats, fraud detection, and suspicious activities online.",
		createdBy: "guardai@example.com",
		createdAt: new Date("2024-09-19"),
	},
];

export function getChatbotById(id: number): ChatbotItem | undefined {
	return chatbots.find((chatbot) => chatbot.id === id);
}
