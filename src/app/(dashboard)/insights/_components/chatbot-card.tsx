import Link from "next/link";
import type React from "react";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { ChatbotIcon, ChevronRightIcon, UserIcon } from "@/components/ui/icons";
import {
	ChatbotItem,
	chatbotBadgeLabel,
	chatbotBadgeVariant,
} from "@/lib/chatbots";
import { Chatbot } from "@/lib/types";

export const ChatbotCard = ({
	id,
	title,
	description,
	icon: Icon,
	email,
}: {
	id: number;
	title: string;
	description: string;
	icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	email: string;
}) => {
	return (
		<Card className="shadow-none h-56 relative">
			<CardHeader>
				<CardTitle className="flex items-center w-full justify-between text-xl font-medium">
					<span className="flex gap-4 items-center">
						{Icon ? (
							<Icon className="w-6 h-6" />
						) : (
							<ChatbotIcon className="w-6 h-6" />
						)}
						{title}
					</span>

					<Badge variant={"blue"} className="font-normal">
						Ai Agent
					</Badge>
				</CardTitle>

				<CardContent className="p-0 py-4">
					<CardDescription className="text-md font-normal line-clamp-3 text-ellipsis">
						{description}
					</CardDescription>
				</CardContent>

				<CardFooter className="flex justify-between p-0 absolute bottom-8 right-8 left-8">
					<div className="flex items-center gap-1 font-normal text-text-sub-text-light text-sm">
						<UserIcon className="w-[18px] h-[18px]" /> <p>{email}</p>
					</div>
					<Link href={`/chatbots/${id}`}>
						<div className="flex items-center text-xs gap-1 cursor-pointer hover:underline">
							<p>Details</p>
							<ChevronRightIcon className="w-4 h-4" />
						</div>
					</Link>
				</CardFooter>
			</CardHeader>
		</Card>
	);
};
