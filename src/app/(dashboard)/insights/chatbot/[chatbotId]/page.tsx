import Link from "next/link";
import React from "react";
import { AreaChartCustom } from "@/components/charts/area-chart";
import { BarChartCustom } from "@/components/charts/bar-chart";
import { Badge } from "@/components/ui/badge";
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbList,
	BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { UserIcon } from "@/components/ui/icons";
import { StatisticCard } from "@/components/ui/statistic-card";
import { DisplayCardTitle } from "@/components/ui/typography";
import { chartData } from "@/lib/chartdata";
import {
	type ChatbotItem,
	chatbotBadgeLabel,
	chatbotBadgeVariant,
	getChatbotById,
} from "@/lib/chatbots";
import { ChatbotDisplayCard } from "../_components/chatbot-display-card";

export default function Page({ params }: { params: { chatbotId: string } }) {
	const { chatbotId } = params;
	const id = Number(chatbotId);

	const chatbot: ChatbotItem | undefined = getChatbotById(id);
	if (Number.isNaN(id)) {
		return <div>Invalid chatbot ID</div>;
	}
	if (!chatbot) {
		return <div>Chatbot not found 🚫</div>;
	}

	console.log(chatbot);
	return (
		<div>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<Link
							className="text-primary-green-normal hover:underline"
							href={"/insights"}
						>
							Insights
						</Link>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<Link
							className="text-primary-green-normal hover:underline"
							href={`/insights?tab=chatbot`}
						>
							Chatbots
						</Link>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<Link href={"#"} className="text-text-main-text hover:underline">
							{chatbot.name}
						</Link>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className="mt-8">
				<ChatbotDisplayCard chatbot={chatbot} />
			</div>

			<div className="mt-8">
				<div className="@container">
					<div className="grid  @[1200px]:grid-cols-2 gap-5">
						<StatisticCard
							title="Statistic"
							href="#"
							className="@[200px]:col-span-2 @[1000px]:col-span-1"
						>
							<BarChartCustom
								data={chartData}
								bars={[
									{
										dataKey: "resourcesUsed",
										barSize: 28,
										fill: "var(--primary-green-normal)",
										fillOpacity: "50%",
									},
								]}
							/>
						</StatisticCard>

						<StatisticCard
							title="Statistic"
							href="#"
							className="@[200px]:col-span-2 @[1000px]:col-span-1"
						>
							<BarChartCustom
								data={chartData}
								bars={[
									{
										dataKey: "resourcesUsed",
										barSize: 28,
										fill: "var(--primary-green-normal)",
										fillOpacity: "50%",
									},
								]}
							/>
						</StatisticCard>
						<StatisticCard title="Statistic" href="#" className="col-span-2">
							<AreaChartCustom
								data={chartData}
								areas={[
									{
										dataKey: "resourcesUsed",
										gradientStart: "var(--primary-green-normal)",
										color: "var(--primary-green-normal)",
										gradientEnd: "white",
										showDots: true,
									},
								]}
							/>
						</StatisticCard>
					</div>
				</div>
			</div>
		</div>
	);
}
