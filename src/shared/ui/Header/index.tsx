"use client";

import {
	AnimatePresence,
	motion
} from "motion/react";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC<{ title?: string; }> = ({ title }) => (
	<header className="flex gap-4 items-center z-100 w-full p-4 justify-between">
		<Link href="/">
			<Image
				src="/logo.svg"
				alt="Header logo"
				width={42}
				height={42}
				className="pointer-events-none select-none"
			/>
		</Link>
			<AnimatePresence mode="wait">
				<motion.p
					key={title}
					initial={{ opacity: 0, height: 0 }}
					animate={{ opacity: 1, height: "auto" }}
					exit={{ opacity: 0, height: 0 }}
					transition={{
						duration: .125,
						ease: [ .34, 1.2, .64, 1 ]
					}}
					className="overflow-hidden text-lg"
				>
				{title}
			</motion.p>
		</AnimatePresence>
	</header>
);

export default Header;
