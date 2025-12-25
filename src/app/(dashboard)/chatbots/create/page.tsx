"use client";
import { atom, useAtom } from "jotai";
import React, { Suspense, useState } from "react";
import { FormProvider } from "react-hook-form";
import Breadcrumbs from "@/components/shared/layout/breacrumbs";
import { InputWrapper } from "@/components/shared/ui/input-wrapper";
import { Button } from "@/components/ui/button";
import { ChatbotIcon, EditPencilIcon } from "@/components/ui/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useSingleChatbot } from "@/hooks/chatbot";
import { modelDraftAtom } from "@/lib/atoms";
import { ChooseIconDropdown } from "../_components/layout/choose-icon";
import { ChooseModel } from "../_components/layout/choose-model";
import { CreatedChatbotDialog } from "../_components/layout/created-chatbot-dialog";
import { ChooseVectorStore } from "../_components/layout/vector-store-choose";
import type { ChatbotType } from "../_lib/types";

export default function ChatbotsCreatePage() {
	const [openIconMenu, setOpenIconMenu] = useState<boolean>(false);
	const [draft] = useAtom(modelDraftAtom);
	const [created, setCreated] = useState<boolean>(false);

	const { form, createChatbot } = useSingleChatbot({
		draft: draft,
		setCreation: setCreated,
	});

	return (
		<>
			<Suspense>
				<Breadcrumbs />
				<ChooseIconDropdown open={openIconMenu} setOpen={setOpenIconMenu} />
				<CreatedChatbotDialog open={created} />
				<FormProvider {...form}>
					<form onSubmit={form.handleSubmit(createChatbot)}>
						<div className="w-full mt-8 flex flex-col items-center justify-center">
							<div
								onClick={() => setOpenIconMenu(true)}
								className="rounded-full aspect-square relative cursor-pointer"
							>
								<ChatbotIcon
									className="w-36 h-36 stroke-1"
									color="var(--primary-green-normal)"
								/>
								<div className="absolute bottom-0.5 bg-white rounded-full border p-2 border-borders-main-dark-3 right-3 aspect-ratio">
									<EditPencilIcon
										color="var(--primary-green-normal)"
										className="w-6 h-6"
									/>
								</div>
							</div>

							<div className="w-full flex-col flex gap-8">
								<div className="w-full flex gap-3 mt-6">
									<InputWrapper className="flex-1">
										<Label>Name</Label>
										<Input
											{...form.register("title")}
											type="text"
											placeholder="Enter the name of the chatbot"
										/>
									</InputWrapper>
									<InputWrapper className="flex-1">
										<Label>Description</Label>
										<Input
											{...form.register("description")}
											type="text"
											placeholder="Enter"
										/>
									</InputWrapper>
								</div>

								<Separator orientation="horizontal" />
								<ChooseVectorStore />
								<Separator orientation="horizontal" />
								<ChooseModel />
								<div className="w-full flex justify-end gap-3">
									<Button variant="secondary">Save as a draft</Button>
									<Button
										disabled={
											!form.formState.isValid || form.formState.isSubmitting
										}
										variant="primary"
									>
										{form.formState.isSubmitting ? "Publishing..." : "Publish"}
									</Button>
								</div>
							</div>
						</div>
					</form>
				</FormProvider>
			</Suspense>
		</>
	);
}
