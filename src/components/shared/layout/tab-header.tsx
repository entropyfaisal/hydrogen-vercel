import React from "react";
import { Separator } from "@/components/ui/separator";
import { SubTitle, TabTitle } from "@/components/ui/typography";

export const TabHeader = ({
	title,
	description,
}: {
	title: string;
	description: string;
}) => {
	return (
		<div className="flex flex-col gap-4">
			<TabTitle>{title}</TabTitle>
			<SubTitle>{description}</SubTitle> <Separator orientation="horizontal" />
		</div>
	);
};
