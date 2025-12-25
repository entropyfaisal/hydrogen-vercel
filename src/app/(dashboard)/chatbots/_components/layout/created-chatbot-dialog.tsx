import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { CheckIcon } from "@/components/ui/icons";

export const CreatedChatbotDialog = ({ open }: { open: boolean }) => {
	return (
		<Dialog open={open}>
			<DialogContent onInteractOutside={(e) => e.preventDefault()}>
				<div className="grid gap-10">
					<div className="flex justify-center">
						<div className="aspect-square bg-[#266E2626]/15 rounded-full p-6">
							<CheckIcon className="w-9 h-9" />
						</div>
					</div>
					<div className="flex flex-col gap-2 items-center">
						<h1 className="font-size-3xl font-semibold">
							Chatbot created successfully
						</h1>
						<p className="font-size-md ">
							You can use your chatbot on the Chatbot page.
						</p>
					</div>
					<div className="flex justify-center gap-4">
						<Link className="w-1/3" href={"/"}>
							<Button className="w-full" variant={"outline"}>
								Home
							</Button>
						</Link>
						<Link href={"/chatbots"} className="w-1/3">
							<Button className="w-full" variant={"primary"}>
								Go to Chatbots Page
							</Button>
						</Link>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	);
};
