"use client";
import type React from "react";
import type { SetStateAction } from "react";
import Dropzone from "react-dropzone";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { UploadIcon } from "@/components/ui/icons";
import useUploadFile, {
	type UploadFilesType,
} from "../../../_hooks/upload-file";
import { FileUploadedCard } from "../ui/file-uploaded-card";

export const UploadFile = ({
	open,
	setOpen,
	submit,
	vectorStoreId,
}: {
	open: boolean;
	setOpen: React.Dispatch<SetStateAction<boolean>>;
	submit: (data: UploadFilesType, vectorStoreId?: number) => Promise<void>;
	vectorStoreId?: number;
}) => {
	const {
		files,

		calculateFileSize,
		removeFile,
		isLoading,
		onDrop,
		handleSubmit,
	} = useUploadFile();

	const MAXIMUM_UPLOAD_SIZE = 5000000;

	const submitForm = (data: UploadFilesType) => {
		if (vectorStoreId) return submit(data, vectorStoreId);
		return submit(data);
	};

	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent className="sm:max-w-[425px]">
				<DialogHeader className="">
					<DialogTitle className="text-xl font-semibold">
						Upload file
					</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit(submitForm)}>
					<Dropzone onDrop={onDrop} maxSize={MAXIMUM_UPLOAD_SIZE}>
						{({ getRootProps, getInputProps }) => (
							<div
								{...getRootProps()}
								className="grid bg-backgrounds-sub-light cursor-pointer border-dashed border border-borders-heavy-border-light p-8 rounded-radius-md"
							>
								<input {...getInputProps()} />
								<div className="flex flex-col gap-4">
									<div className="p-3 rounded-full bg-backgrounds-main-light w-12 h-12 mx-auto">
										<UploadIcon className="w-6 h-6" />
									</div>
									<div className="grid gap-1 text-center">
										<h1 className="font-size-md text-text-main-text font-medium">
											Choose a file or drag & drop it here
										</h1>
										<p className="text-text-sub-text font-size-xs font-normal">
											JPEG, PNG, PDF, and MP4 formats, up to 5MB
										</p>
									</div>
								</div>
								<div className="mt-6 mx-auto">
									<Button
										variant={"outline"}
										className="border-borders-sub-light"
										type="button"
									>
										Browse Files
									</Button>
								</div>
							</div>
						)}
					</Dropzone>

					<div className="w-full max-h-[204px] overflow-y-scroll">
						{files.map((file, index) => (
							<FileUploadedCard
								key={index}
								title={file.name}
								size={file.size / 1000}
								onClickTrash={() => removeFile(file)}
							/>
						))}
					</div>
					<DialogFooter className="mt-8">
						<Button disabled={isLoading} variant={"primary"} type="submit">
							Done
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
