import { useAtom } from "jotai";
import Link from "next/link";
import React from "react";
import { DownloadIcon, FileIcon } from "@/components/ui/icons";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { OpenedFileAtom, OpenFileRelatedVectorstoresAtom } from "@/lib/atoms";
import { FileItem, fileTypeLabels } from "@/lib/files";
import type { FileResponse } from "@/lib/types";

export const FilesTabularView = ({ files }: { files: FileResponse[] }) => {
	const [_openRelated, setOpenRelated] = useAtom<boolean>(
		OpenFileRelatedVectorstoresAtom,
	);
	const [_openedFile, setOpenedFile] = useAtom<number>(OpenedFileAtom);
	return (
		<div className="border-2 border-borders-sub-light  rounded-radius-md">
			<Table className="">
				<TableHeader className="rounded-lg">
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
					{files?.map((file) => (
						<>
							<TableRow>
								<TableCell width={50}>
									<FileIcon
										className="w-6 h-6 mx-auto"
										color="var(--primary-green-normal)"
									/>
								</TableCell>
								<TableCell>#{file?.id}</TableCell>
								<TableCell>{file?.title}</TableCell>
								<TableCell>{fileTypeLabels[file?.extension]}</TableCell>
								<TableCell>
									{file?.status > 2 ? (
										<p
											onClick={() => {
												setOpenedFile(file.id);
												setOpenRelated(true);
											}}
											className="text-primary-green-normal underline cursor-pointer"
										>
											used
										</p>
									) : (
										<p className="text-status-red">unused</p>
									)}
								</TableCell>
								<TableCell>{file.created_at}</TableCell>
								<TableCell>{file.email}</TableCell>
								<TableCell>
									<Link href={"#"}>
										<DownloadIcon className="w-[18px] h-[18px]" />
									</Link>
								</TableCell>
							</TableRow>
						</>
					))}
				</TableBody>
			</Table>
		</div>
	);
};
