"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

type NavigationGuardContextType = {
	guardActive: boolean;
	enableGuard: () => void;
	disableGuard: () => void;
	pendingUrl: string | null;
	clearPending: () => void;
	continueNavigation: () => void;
};

const NavigationGuardContext = createContext<NavigationGuardContextType | null>(
	null,
);

export function NavigationGuardProvider({
	children,
}: {
	children: React.ReactNode;
}) {
	const router = useRouter();

	const [guardActive, setGuardActive] = useState(false);
	const [pendingUrl, setPendingUrl] = useState<string | null>(null);

	// API exposed to consumer
	const enableGuard = () => setGuardActive(true);
	const disableGuard = () => setGuardActive(false);
	const clearPending = () => setPendingUrl(null);

	const continueNavigation = () => {
		if (pendingUrl) router.push(pendingUrl);
		setPendingUrl(null);
	};

	// -------------------------
	// Intercept all link clicks
	// -------------------------
	useEffect(() => {
		if (!guardActive) return;

		const handler = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			const anchor = target.closest("a");
			if (!anchor) return;

			const href = anchor.getAttribute("href");
			if (!href?.startsWith("/")) return;

			// allow bypass links (your dialog buttons can use this)
			if (anchor.dataset.bypass === "true") return;

			e.preventDefault();
			setPendingUrl(href);
		};

		document.addEventListener("click", handler);
		return () => document.removeEventListener("click", handler);
	}, [guardActive]);

	return (
		<NavigationGuardContext.Provider
			value={{
				guardActive,
				enableGuard,
				disableGuard,
				pendingUrl,
				clearPending,
				continueNavigation,
			}}
		>
			{children}
		</NavigationGuardContext.Provider>
	);
}

export function useNavigationGuard() {
	const ctx = useContext(NavigationGuardContext);
	if (!ctx) {
		throw new Error(
			"useNavigationGuard must be used inside NavigationGuardProvider",
		);
	}
	return ctx;
}
