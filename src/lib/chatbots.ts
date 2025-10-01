import { ChatbotIcon } from "@/components/ui/icons";

export type ChatbotItem = {
  id: number;
  name: string;
  role: "AI_Agent" | "Advanced";
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  email: string;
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

export const chatbots: ChatbotItem[] = [
  {
    id: 1,
    name: "ChatbotAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Designed to interact with users in natural conversations and provide relevant answers.",
    email: "chatbotai@example.com",
    createdAt: new Date("2023-02-15"),
  },
  {
    id: 2,
    name: "DataBot",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Processes and cleans raw datasets for analysis, ensuring data is structured and reliable.",
    email: "databot@example.com",
    createdAt: new Date("2023-05-10"),
  },
  {
    id: 3,
    name: "InsightAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Generates business insights and trends by analyzing patterns in real-time data.",
    email: "insightai@example.com",
    createdAt: new Date("2023-07-22"),
  },
  {
    id: 4,
    name: "VisionBot",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Specializes in computer vision tasks like object detection, image tagging, and recognition.",
    email: "visionbot@example.com",
    createdAt: new Date("2023-09-03"),
  },
  {
    id: 5,
    name: "LangChainAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Expert in handling multi-step conversations and providing contextual answers.",
    email: "langchainai@example.com",
    createdAt: new Date("2023-11-18"),
  },
  {
    id: 6,
    name: "PredictorX",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Forecasts outcomes and future events using predictive analytics and ML models.",
    email: "predictorx@example.com",
    createdAt: new Date("2024-01-05"),
  },
  {
    id: 7,
    name: "SupportGenie",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Acts as a virtual support agent, handling FAQs and assisting customers automatically.",
    email: "supportgenie@example.com",
    createdAt: new Date("2024-02-14"),
  },
  {
    id: 8,
    name: "AutoBot",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Automates repetitive workflows and optimizes processes for efficiency.",
    email: "autobot@example.com",
    createdAt: new Date("2024-03-09"),
  },
  {
    id: 9,
    name: "HealthAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Provides medical knowledge assistance, symptom tracking, and wellness advice.",
    email: "healthai@example.com",
    createdAt: new Date("2024-04-21"),
  },
  {
    id: 10,
    name: "FinanceBot",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Analyzes financial transactions, trends, and investment opportunities.",
    email: "financebot@example.com",
    createdAt: new Date("2024-05-30"),
  },
  {
    id: 11,
    name: "TutorAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Acts as a personal tutor, answering educational questions and explaining concepts.",
    email: "tutorai@example.com",
    createdAt: new Date("2024-06-12"),
  },
  {
    id: 12,
    name: "TravelMate",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Assists users in planning trips, booking tickets, and recommending destinations.",
    email: "travelmate@example.com",
    createdAt: new Date("2024-07-01"),
  },
  {
    id: 13,
    name: "ShopHelper",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Guides users in e-commerce platforms, suggesting products based on preferences.",
    email: "shophelper@example.com",
    createdAt: new Date("2024-07-15"),
  },
  {
    id: 14,
    name: "NewsBot",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Collects, summarizes, and delivers the latest news across different industries.",
    email: "newsbot@example.com",
    createdAt: new Date("2024-08-03"),
  },
  {
    id: 15,
    name: "CreativeAI",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Generates creative text, stories, and content tailored to user prompts.",
    email: "creativeai@example.com",
    createdAt: new Date("2024-08-20"),
  },
  {
    id: 16,
    name: "TaskMaster",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Helps manage daily tasks, reminders, and productivity tracking efficiently.",
    email: "taskmaster@example.com",
    createdAt: new Date("2024-09-02"),
  },
  {
    id: 17,
    name: "LegalBot",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Provides legal information, contract insights, and compliance guidance.",
    email: "legalbot@example.com",
    createdAt: new Date("2024-09-15"),
  },
  {
    id: 18,
    name: "WeatherAI",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Delivers accurate forecasts, climate analysis, and real-time weather alerts.",
    email: "weatherai@example.com",
    createdAt: new Date("2024-09-22"),
  },
  {
    id: 19,
    name: "MusicGenie",
    role: "AI_Agent",
    icon: ChatbotIcon,
    description:
      "Creates personalized playlists, recommends songs, and analyzes music taste.",
    email: "musicgenie@example.com",
    createdAt: new Date("2024-09-21"),
  },
  {
    id: 20,
    name: "GuardAI",
    role: "Advanced",
    icon: ChatbotIcon,
    description:
      "Monitors for security threats, fraud detection, and suspicious activities online.",
    email: "guardai@example.com",
    createdAt: new Date("2024-09-19"),
  },
];

export function getChatbotById(id: number): ChatbotItem | undefined {
  return chatbots.find((chatbot) => chatbot.id === id);
}
