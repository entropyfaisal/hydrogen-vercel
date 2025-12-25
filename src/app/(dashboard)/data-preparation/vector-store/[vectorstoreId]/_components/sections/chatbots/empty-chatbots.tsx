import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import {
	ChatbotIcon,
	EmptyChatbotsIcon,
	FilesEmptyIcon,
} from "@/components/ui/icons";

export const EmptyRelatedChabots = () => {
	return (
		<div className=" flex flex-col items-center text-center mt-16">
			<EmptyChatbotsIcon className=" w-[296px]" />
			<div className="flex flex-col gap-1">
				<h2 className="font-size-xl font-semibold">Looks like it's empty!</h2>
				<p className="font-size-xs text-[#717279] font-regular">
					There is no chatbot associated with the vector store,{" "}
					<Link href={"/chatbots/create"} className="text-primary-green-normal">
						Create now
					</Link>
				</p>
			</div>
		</div>
	);
};
