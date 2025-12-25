// src/hooks/useVectorStore.ts

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { mutate } from "swr";
import { z } from "zod";
import { fetcher } from "@/lib/api-fetcher";
import { apiClient } from "@/lib/axios";

// ✅ Schema
export const vectorStoreSchema = z.object({
	title: z.string().nonempty("You must enter the vector store's name."),
	description: z
		.string()
		.nonempty("You must enter the vector store's description."),
	tags: z.array(z.string()).max(5, "Maximum number of tags is 5").optional(),
	filters: z
		.array(
			z.object({
				key: z.string().optional(),
				type: z.string().optional(),
			}),
		)
		.optional(),
});

export const tagsSchema = vectorStoreSchema.shape.tags;
export type FormFields = z.infer<typeof vectorStoreSchema>;

export const useVectorStore = (
	setOpen?: React.Dispatch<React.SetStateAction<boolean>>,
) => {
	const [tags, setTags] = useState<string[]>([]);

	const {
		register,
		formState: { errors, isSubmitting },
		reset,

		handleSubmit,
		setValue,
	} = useForm<FormFields>({
		resolver: zodResolver(vectorStoreSchema),
		defaultValues: {
			filters: [],
		},
	});

	const router = useRouter();
	const onSubmit: SubmitHandler<FormFields> = async (data) => {
		console.log("🟢 Submitting vector store...");
		console.log("Data:", data);
		console.log("isSubmitting:", { isSubmitting });
		await apiClient
			.post("/knowledge_bases/", data)
			.then((_res) => {
				mutate("list_knowledge_bases");
			})
			.catch((e) => console.log(e));
		reset();
		setTags([]);
		setOpen(false);
	};

	const deleteVectorstore = async (id: number) => {
		try {
			const response = await fetch(
				`${process.env.NEXT_PUBLIC_API_URL}/knowledge_bases/${id}`,
				{
					method: "DELETE",
				},
			);
			if (!response.ok) throw new Error("Not successful");
			console.log(await response.json());
			router.push("/data-preparation/vector-store");
		} catch (err) {
			console.log(`Request failed: ${err}`);
		}
	};

	useEffect(() => {
		const result = tagsSchema.safeParse(tags);
		setValue("tags", tags);
		if (!result.success) {
			console.warn(result.error.issues[0].message);
		}
	}, [tags, setValue]);

	useEffect(() => {
		reset();
		return () => reset();
	}, [reset]);

	return {
		register,
		errors,
		handleSubmit,
		onSubmit,
		reset,
		isSubmitting,
		tags,
		setTags,
		deleteVectorstore,
	};
};
