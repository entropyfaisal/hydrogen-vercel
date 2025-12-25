import { zodResolver } from "@hookform/resolvers/zod";
import type React from "react";
import { type SetStateAction, useEffect, useState } from "react";
import { FormSubmitHandler, SubmitHandler, useForm } from "react-hook-form";
import { string, z } from "zod";
import { InputWrapper } from "@/components/shared/ui/input-wrapper";
import { TagInput } from "@/components/shared/ui/tag-input";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetcher } from "@/lib/api-fetcher";
import { useVectorStore } from "../../_hooks/useVectorstore";
import { tagsSchematic } from "../../_lib/schemas";

export const CreateVectorStore = ({
	open,
	setOpen,
}: {
	open: boolean;
	setOpen: React.Dispatch<SetStateAction<boolean>>;
}) => {
	const {
		register,
		errors,
		isSubmitting,
		reset,
		onSubmit,
		handleSubmit,
		tags,
		setTags,
	} = useVectorStore(setOpen);

	useEffect(() => {
		reset();
		setTags([]);
	}, [reset, setTags]);

	return (
		<Dialog
			open={open}
			onOpenChange={() => {
				setOpen(!open);
				setTags([]);
			}}
		>
			<DialogContent className="sm:max-w-[425px] px-16 py-10 gap-0">
				<DialogHeader className="space-y-1">
					<DialogTitle className="text-xl font-semibold ">
						Create vector store
					</DialogTitle>

					<DialogDescription className="pt-0">
						Create your own vector store now.
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit(onSubmit)}>
					<div className="grid gap-4 mt-6">
						<div className="grid gap-2">
							<Label htmlFor="name-1" className="flex gap-1">
								<span className="text-red-700">*</span>Name
							</Label>
							<Input
								id="name-1"
								{...register("title")}
								placeholder="Enter the name of the vector store"
								className={
									errors?.title &&
									"border-red-600 focus:outline-0 focus-visible:ring-0  focus:border-red-600"
								}
							/>
							{errors.title && (
								<p className="text-xs text-red-600">{errors.title?.message}</p>
							)}
						</div>
						<div className="grid gap-2">
							<Label htmlFor="username-1" className="flex gap-1">
								<span className="text-red-700">*</span>Description
							</Label>
							<Input
								{...register("description")}
								id="username-1"
								name="description"
								placeholder="Enter description"
								className={errors.description && "border-red-600"}
							/>
							{errors.description && (
								<p className="text-xs text-red-600">
									{errors.description?.message}
								</p>
							)}
						</div>
						<InputWrapper>
							<Label>Tags</Label>
							<TagInput tags={tags} setTags={setTags} maxTags={5} />
							{errors.tags && (
								<p className="text-xs text-red-600">{errors.tags?.message}</p>
							)}
						</InputWrapper>
					</div>

					<DialogFooter className="mt-6">
						<Button variant={"primary"} type="submit" disabled={isSubmitting}>
							{isSubmitting ? "Submitting..." : "Create"}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
