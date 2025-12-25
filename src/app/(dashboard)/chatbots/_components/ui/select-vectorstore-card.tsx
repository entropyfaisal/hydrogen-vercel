import { ChevronRight } from "lucide-react";
import React from "react";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { VectorStoreIcon } from "@/components/ui/icons";
import { useDynamicSidebar } from "@/components/ui/right-sidebar-provider";
import { useSidebar } from "@/components/ui/sidebar";
import { VectorStoreDetails } from "../layout/vector-store-details/vectorstore-details";

interface Props {
	title: string;
	tags: string[];
	id: number;
	isSelected: boolean;
	onToggle: () => void;
}

export const SelectVectorstoreCard = React.memo(
	({ title, tags, id, isSelected, onToggle }: Props) => {
		const { openSidebar } = useDynamicSidebar();
		const { setOpen } = useSidebar();

		return (
			<div
				className={`border ${
					isSelected
						? "border-primary-green-normal"
						: "border-borders-sub-light"
				} rounded-lg p-5 flex flex-col gap-4 relative transition-all h-full cursor-pointer`}
			>
				{/* FULL CARD CLICKABLE LAYER BEHIND CONTENT */}
				<div className="absolute inset-0 z-10" onClick={onToggle} />

				{/* CARD CONTENT */}
				<div className="relative  flex flex-col gap-4">
					<div className="flex justify-between items-center">
						<div className="flex items-center gap-2 pointer-events-none">
							<VectorStoreIcon className="w-6 h-6" />
							<h1 className="font-size-md font-medium">{title}</h1>
						</div>

						{/* CHECKBOX */}
						<Checkbox
							checked={isSelected}
							onCheckedChange={onToggle}
							className="border border-borders-main-light rounded-md bg-backgrounds-medium w-5 h-5 z-30"
							onClick={(e) => e.stopPropagation()} // prevent double toggle
						/>
					</div>

					<div className="flex items-center justify-between mt-3">
						<div className="w-1/2 overflow-hidden gap-1 flex items-center pointer-events-none">
							{tags?.map((tag) => (
								<Badge key={tag} variant="blue">
									{tag}
								</Badge>
							))}
						</div>

						{/* DETAILS LINK ABOVE CLICKABLE LAYER */}
						<p
							className="flex gap-2 items-center font-size-sm hover:underline z-40 relative cursor-pointer"
							onClick={(e) => {
								e.stopPropagation(); // prevent triggering card toggle
								setOpen(false);
								openSidebar(<VectorStoreDetails id={id} />, "");
							}}
						>
							Details <ChevronRight className="w-4 h-4" />
						</p>
					</div>
				</div>
			</div>
		);
	},
);

SelectVectorstoreCard.displayName = "SelectVectorstoreCard";
