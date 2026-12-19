"use client";

import { Button } from "@/shared/ui";
import {
	AnimatePresence,
	useMotionValueEvent,
	useScroll,
	motion
} from "motion/react";
import { useState } from "react";
import { LuArrowUp } from "react-icons/lu";

const AppFooter: React.FC<{ onUpClick?: () => void; }> = ({ onUpClick }) => {
	const { scrollYProgress } = useScroll();
	const [ isUp, setUp ] = useState<boolean>(false);

	useMotionValueEvent(scrollYProgress, "change", (prev) => {
		setUp(prev >= .1);
	});

	return (
		<footer className="flex justify-between items-center p-4 gap-4 w-full bg-back pb-24">
			<AnimatePresence
				initial={false}
				mode="wait"
			>
				{isUp && (
					<motion.div 
						className="fixed right-0 bottom-12"
						initial={{
							opacity: 0,
							right: "-25%"
						}}
						animate={{
							opacity: 1,
							right: 0
						}}
						exit={{
							opacity: 0,
							right: "-25%"
						}}
					>
						<Button
							variant="second"
							onClick={onUpClick}
							className="pointer-events-auto rounded-r-none! pr-8! scale-125"
						>
							<LuArrowUp />
						</Button>
					</motion.div>
				)}
			</AnimatePresence>
		</footer>
	);
};

export default AppFooter;
