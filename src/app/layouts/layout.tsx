"use client";

import "../style.css";
import {
	QueryClient,
	QueryClientProvider
} from "@tanstack/react-query";
import { useState } from "react";
import AppHeader from "./app-header";
import AppFooter from "./app-footer";
import ModalOverlay from "@/shared/ui/Modal/overlay";
import { useModal } from "@/shared/lib";

/**
 * Main layout
 *
 * @example
 * <LayoutDefault />
*/
const Layout: React.FC<{ children?: React.ReactNode; }> = ({ children }) => {
	const [ query ] = useState(() => new QueryClient());
	const isModal = useModal((state) => state.open);

	return (
		<QueryClientProvider client={query}>
			<div className={`flex flex-col max-w-full w-4xl items-center flex-1 gap-4 ${isModal && "max-h-screen! overflow-hidden!" || ""}`}>
				<AppHeader />
				<main className="flex-1 flex flex-col gap-4 w-full max-lg:px-6">
					{children}
				</main>
				<AppFooter
					onUpClick={() => {
						window.scrollTo({
							top: 0,
							behavior: "smooth"
						});
					}}
				/>
			</div>
			<ModalOverlay />
		</QueryClientProvider>
	);
};

export default Layout;
