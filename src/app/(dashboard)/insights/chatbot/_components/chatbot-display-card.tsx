import type React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarIcon, ChatbotIcon, UserIcon } from "@/components/ui/icons";
import { DisplayCardTitle } from "@/components/ui/typography";
import {
	ChatbotItem,
	chatbotBadgeLabel,
	chatbotBadgeVariant,
} from "@/lib/chatbots";

export const ChatbotDisplayCard = ({
	id,
	title,
	description,
	icon: Icon,
	email,
	createdAt,
}: {
	id?: number;
	title?: string;
	description?: string;
	icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
	email?: string;
	createdAt?: Date;
}) => {
	return (
		<div className="bg-backgrounds-medium p-10 rounded-radius-md flex gap-4">
			<div className="flex w-full gap-4">
				<div className="flex items-start">
					<div className="bg-status-subtle-green/95 aspect-square p-5 rounded-full">
						{Icon ? (
							<Icon className="w-9 h-9" color="var(--primary-green-normal)" />
						) : (
							<ChatbotIcon
								className="w-9 h-9"
								color="var(--primary-green-normal)"
							/>
						)}
					</div>
				</div>

				<div className="flex flex-col gap-2.5">
					<div className="flex items-center gap-6">
						<DisplayCardTitle>{title}</DisplayCardTitle>
						<Badge className="font-normal" variant={"blue"}>
							AI Agent
						</Badge>
					</div>
					<div className="text-text-sub-text">
						<p>{description}</p>
					</div>

					<div className="flex gap-3 items-center">
						<div className="flex gap-1 items-center">
							<UserIcon className="w-4 h-4" color="var(--icons-heavy-light)" />{" "}
							<span className="text-text-sub-text-light font-normal">
								{email}
							</span>
						</div>

						<div className="flex gap-1 items-center">
							<p className="text-text-sub-text-light font-normal flex items-center gap-1">
								<CalendarIcon className="w-4 h-4" />
								{createdAt?.toISOString().slice(0, 10).replace(/-/g, "/")}
							</p>
						</div>
					</div>
				</div>
			</div>
			<div className="flex items-center gap-2">
				<Button
					variant={"primary"}
					className="rounded-radius-md  h-auto px-3 py-0.5"
				>
					Edit chatbot
				</Button>
			</div>
		</div>
	);
};
