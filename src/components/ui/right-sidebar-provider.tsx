// DynamicSidebarContext.tsx
"use client";
import React, {
	createContext,
	type ReactNode,
	useContext,
	useState,
} from "react";

// Define the shape of the context state
interface DynamicSidebarContextType {
	isOpen: boolean;
	content: ReactNode; // This will hold the component/JSX to render
	title: string;
	openSidebar: (content: ReactNode, title?: string) => void;
	closeSidebar: () => void;
}

const DynamicSidebarContext = createContext<
	DynamicSidebarContextType | undefined
>(undefined);

export const DynamicSidebarProvider = ({
	children,
}: {
	children: ReactNode;
}) => {
	const [isOpen, setIsOpen] = useState(false);
	const [content, setContent] = useState<ReactNode>(null);
	const [title, setTitle] = useState("Details");

	const openSidebar = (content: ReactNode, newTitle: string = "Details") => {
		setTitle(newTitle);
		setContent(content);
		setIsOpen(true);
	};

	const closeSidebar = () => {
		setIsOpen(false);
		// Optional: Clear content after closing animation for better memory/rendering
		setTimeout(() => setContent(null), 300);
	};

	return (
		<DynamicSidebarContext.Provider
			value={{ isOpen, content, title, openSidebar, closeSidebar }}
		>
			{children}
		</DynamicSidebarContext.Provider>
	);
};

export const useDynamicSidebar = () => {
	const context = useContext(DynamicSidebarContext);
	if (context === undefined) {
		throw new Error(
			"useDynamicSidebar must be used within a DynamicSidebarProvider",
		);
	}
	return context;
};
