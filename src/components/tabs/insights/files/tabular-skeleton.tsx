import React from "react";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";

export const FilesTabularSkeleton = ({ rows = 5 }: { rows?: number }) => {
	return (
		<div className="border-2 border-borders-sub-light rounded-radius-md animate-pulse">
			<Table>
				<TableHeader>
					<TableRow className="text-text-main-text bg-primary-green-dark-active text-center">
						<TableHead></TableHead>
						<TableHead>ID</TableHead>
						<TableHead>Name</TableHead>
						<TableHead>Type</TableHead>
						<TableHead>Use case</TableHead>
						<TableHead>Upload date</TableHead>
						<TableHead>Created by</TableHead>
						<TableHead></TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{Array.from({ length: rows }).map((_, index) => (
						<TableRow key={index}>
							<TableCell>
								<div className="h-6 w-6 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-10 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-32 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-16 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-20 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-24 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-4 w-28 bg-gray-300 rounded mx-auto" />
							</TableCell>
							<TableCell>
								<div className="h-6 w-6 bg-gray-300 rounded mx-auto" />
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</div>
	);
};
