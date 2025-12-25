import { XIcon } from "lucide-react";
import type React from "react";
import { Badge } from "../../ui/badge";

export const FilterTag = ({
	children,
	...props
}: {
	props?: any;
	children: React.ReactNode;
}) => {
	return (
		<Badge className="flext justify-between" variant={"secondary"} {...props}>
			<span className="font-medium text-text-sub-text-light">{children}</span>
			<span className="font-normal">
				<XIcon
					className="w-3 h-3"
					strokeWidth={3}
					stroke="var(--icons-sub-light)"
				/>
			</span>
		</Badge>
	);
};
