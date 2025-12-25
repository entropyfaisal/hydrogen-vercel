import z from "zod";
export const tagsSchematic = z
	.array(z.string().min(2, "Tag must be at least 2 characters."))
	.max(6, "Only 6 tags allowed");
