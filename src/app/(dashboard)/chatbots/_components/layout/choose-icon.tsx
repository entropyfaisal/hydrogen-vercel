import type React from "react";
import type { SetStateAction } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { SidebarSeparator } from "@/components/ui/sidebar";

export const ChooseIconDropdown = ({
	open,
	setOpen,
}: {
	open: boolean;
	setOpen: React.Dispatch<SetStateAction<boolean>>;
}) => {
	return (
		<Dialog open={open} onOpenChange={setOpen}>
			<DialogContent>
				{" "}
				<DialogHeader>
					<DialogTitle>Choose Icon</DialogTitle>
				</DialogHeader>
				<Separator orientation="horizontal" />
			</DialogContent>
		</Dialog>
	);
};
