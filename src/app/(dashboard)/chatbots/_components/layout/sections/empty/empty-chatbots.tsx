import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { ChatbotIcon, FilesEmptyIcon } from "@/components/ui/icons";

export const EmptyChatbots = () => {
	return (
		<div className=" flex flex-col items-center text-center gap-8 mt-16">
			<FilesEmptyIcon className="h-32" />
			<div className="flex flex-col gap-4">
				<span>
					<h2 className="font-size-xl font-medium">Looks like it's empty!</h2>
					<p className="text-text-sub-text-light font-normal font-size-sm mt-1.5 ">
						You didn't create a chatbot.
					</p>
				</span>
				<Link href="/chatbots/create">
					<Button variant="primary">
						Create chatbot <ChatbotIcon className="w-4 h-4" color="#fff" />
					</Button>
				</Link>
			</div>
		</div>
	);
};
