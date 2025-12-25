"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import React from "react";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

type BreadcrumbLabelFnArgs = {
	segment: string; // raw segment (e.g. "my-project" or "123")
	href: string; // resolved href for this crumb (e.g. "/projects/123")
	index: number; // 0-based index of the segment
	segments: string[]; // all segments
	searchParams: URLSearchParams | null;
};

type BreadcrumbLabel =
	| string
	| ((args: BreadcrumbLabelFnArgs) => string | Promise<string>);

type BreadcrumbMap = Record<string, BreadcrumbLabel>;

export function Breadcrumbs({
	breadcrumbMap,
	homeLabel = "Home",
	showRoot = true,
}: {
	breadcrumbMap?: BreadcrumbMap;
	homeLabel?: string;
	showRoot?: boolean;
}) {
	const pathname = usePathname() ?? "/";
	const searchParamsRaw = useSearchParams();
	const searchParams = searchParamsRaw
		? new URLSearchParams(String(searchParamsRaw))
		: null;

	// split and ignore empty segments
	const rawSegments = pathname.split("/").filter(Boolean);

	// accumulate path pieces to build hrefs
	const crumbs = rawSegments.map((seg, idx) => {
		const href = `/${rawSegments.slice(0, idx + 1).join("/")}`;
		return { segment: seg, href, index: idx };
	});

	// prettify segments if no map provided
	const prettify = (s: string) => {
		try {
			s = decodeURIComponent(s);
		} catch {
			/* ignore */
		}
		const cleaned = s.replace(/[-_]+/g, " ").trim();
		if (/^\d+$/.test(cleaned)) return cleaned;
		if (cleaned.length === 0) return "·";
		return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
	};

	// resolve label based on map or prettify
	const resolveLabel = (href: string, seg: string, idx: number) => {
		if (!breadcrumbMap) return prettify(seg);

		// exact href
		if (breadcrumbMap[href]) {
			const v = breadcrumbMap[href]!;
			return typeof v === "string"
				? v
				: (v as BreadcrumbLabelFn)({
						segment: seg,
						href,
						index: idx,
						segments: rawSegments,
						searchParams,
					});
		}

		// by segment
		if (breadcrumbMap[seg]) {
			const v = breadcrumbMap[seg]!;
			return typeof v === "string"
				? v
				: (v as BreadcrumbLabelFn)({
						segment: seg,
						href,
						index: idx,
						segments: rawSegments,
						searchParams,
					});
		}

		// wildcard patterns
		for (const key of Object.keys(breadcrumbMap)) {
			if (key.includes("[") || key.includes(":") || key.includes("*")) {
				const pattern = key
					.replace(/\[/g, "")
					.replace(/\]/g, "")
					.replace(/:([a-zA-Z0-9_]+)/g, "[^/]+")
					.replace(/\*/g, ".*");
				const regex = new RegExp(`^${pattern.replace(/\[.*?\]/g, "[^/]+")}$`);
				if (regex.test(href)) {
					const v = breadcrumbMap[key]!;
					return typeof v === "string"
						? v
						: (v as BreadcrumbLabelFn)({
								segment: seg,
								href,
								index: idx,
								segments: rawSegments,
								searchParams,
							});
				}
			}
		}

		return prettify(seg);
	};

	// no crumbs = root page
	if (crumbs.length === 0) {
		return (
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbPage>{homeLabel}</BreadcrumbPage>
				</BreadcrumbList>
			</Breadcrumb>
		);
	}

	return (
		<Breadcrumb>
			<BreadcrumbList className="flex items-center space-x-2">
				{showRoot && (
					<>
						<BreadcrumbItem key="root">
							<BreadcrumbLink className="text-primary-green-normal" asChild>
								<Link href="/" aria-label="Home">
									{homeLabel}
								</Link>
							</BreadcrumbLink>
						</BreadcrumbItem>
						{crumbs.length > 0 && <BreadcrumbSeparator />}
					</>
				)}

				{crumbs.map((c, i) => {
					const isLast = i === crumbs.length - 1;
					const label = resolveLabel(c.href, c.segment, c.index);

					return (
						<React.Fragment key={c.href}>
							<BreadcrumbItem>
								{isLast ? (
									<BreadcrumbPage aria-current="page">{label}</BreadcrumbPage>
								) : (
									<BreadcrumbLink className="text-primary-green-normal" asChild>
										<Link href={c.href}>{label}</Link>
									</BreadcrumbLink>
								)}
							</BreadcrumbItem>

							{!isLast && <BreadcrumbSeparator />}
						</React.Fragment>
					);
				})}
			</BreadcrumbList>
		</Breadcrumb>
	);
}

export default Breadcrumbs;
