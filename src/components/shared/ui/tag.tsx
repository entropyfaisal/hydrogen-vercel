import { XIcon } from "lucide-react";
import type React from "react";
import type { SetStateAction } from "react";
import { Badge } from "@/components/ui/badge";

export const Tag = ({
	name,
	setTags,
}: {
	name: string;
	setTags: React.Dispatch<SetStateAction<string[]>>;
}) => {
	return (
		<Badge
			onClick={() => setTags((tags) => tags.filter((tag) => tag !== name))}
			variant={"blue"}
			className="hover:shadow-sm flex items-center cursor-pointer gap-2"
		>
			{name} <XIcon className="w-3 h-3" />
		</Badge>
	);
};
