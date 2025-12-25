"use client";

import { useNavigationGuard } from "@/components/shared/layout/navigation-guard";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";

export function CustomNavigationDialog() {
	const { pendingUrl, continueNavigation, clearPending } = useNavigationGuard();

	const isOpen = !!pendingUrl;

	return (
		<Dialog open={isOpen} onOpenChange={clearPending}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>Leave this page?</DialogTitle>
				</DialogHeader>

				<p className="text-sm text-muted-foreground">
					You have unsaved changes. Are you sure you want to navigate away?
				</p>

				<DialogFooter className="gap-2">
					<Button variant="outline" onClick={clearPending} data-bypass="true">
						Stay
					</Button>
					<Button onClick={continueNavigation} data-bypass="true">
						Leave
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}
