import { zodResolver } from "@hookform/resolvers/zod";
import { useAtom } from "jotai";
import { FormEvent, useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { mutate } from "swr";
import * as z from "zod";
import { OpenUploadFileAtom } from "@/lib/atoms";
import { apiClient } from "@/lib/axios";

export const uploadFilesSchema = z.object({
	files: z.array(z.file()).nonempty(),
});

export type UploadFilesType = z.infer<typeof uploadFilesSchema>;

export default function useUploadFile() {
	const [isLoading, _setIsLoading] = useState<boolean>(false);

	const [_, _setOpenUpload] = useAtom<boolean>(OpenUploadFileAtom);
	const { setValue, watch, getValues, handleSubmit } = useForm<UploadFilesType>(
		{
			resolver: zodResolver(uploadFilesSchema),
		},
	);

	const files = watch("files") || [];
	const prevFiles = getValues("files") || [];

	const calculateFileSize = (files: File[]): number => {
		const totalSize: number = files.reduce((acc, file) => acc + file.size, 0);
		return totalSize;
	};

	const removeFile = (fileToRemove: File) => {
		setValue(
			"files",
			prevFiles.filter((file) => file !== fileToRemove),
		);
	};

	const onDrop = useCallback(
		(acceptedFiles: File[]) => {
			console.log(acceptedFiles);
			const currentFiles = getValues("files") || [];

			if (acceptedFiles.length !== 0) {
				setValue("files", [...currentFiles, ...acceptedFiles]);
			}
		},
		[getValues, setValue],
	);

	const fileSchema = z.file();
	fileSchema.min(0);
	fileSchema.max(5000000, "File size must be less than 5MB");

	return {
		files,

		calculateFileSize,
		removeFile,
		onDrop,
		isLoading,
		handleSubmit,
		setValue,
	};
}
