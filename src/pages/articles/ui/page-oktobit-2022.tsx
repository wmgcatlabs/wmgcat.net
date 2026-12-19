"use client";

import { useHeader } from "@/features/header-titles";
import { MasonryTable } from "@/shared/ui";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";

const ITEMS = [
	"abyss",
	"anybody-there",
	"attic",
	"bait",
	"burst-of-emotions",
	"carnival",
	"closed-door",
	"dialogue",
	"evening-blues",
	"firefly",
	"helping-hand",
	"hideaway",
	"imaginary-friend",
	"observer",
	"piercing-cold",
	"secret-wish",
	"striped",
	"superiority",
	"the-best-moment-of-the-day",
	"tower"
];

const PageOktobit2022: React.FC = () => {
	const [ select, setSelect ] = useState<number>(0);
	useEffect(() => {
		useHeader.getState().setTitle("Oktobit 2022");
	}, []);

	return (
		<article className="flex flex-col items-center gap-4 text-xl text-text select-none">
			<AnimatePresence
				mode="wait"
				initial={true}
			>
				<motion.span
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					key={ITEMS[select]}
				>
					<Image
						src={`https://wmgcat.s3.eu-north-1.amazonaws.com/articles/oktobit-2022/${ITEMS[select]}.png`}
						width={640}
						height={640}
						alt={ITEMS[select]}
					/>
				</motion.span>
			</AnimatePresence>
			<div className="w-full">
				<MasonryTable
					items={ITEMS}
					render={(item, i) => (
						<AnimatePresence
							mode="wait"
							initial={true}
						>
							<motion.div
								initial={{ opacity: 0 + i / 20 }}
								animate={{ opacity: 1 }}
								className={`bg-primary! cursor-pointer rounded-2xl`}
								onClick={() => setSelect(i)}
							>
								<Image
									src={`https://wmgcat.s3.eu-north-1.amazonaws.com/articles/oktobit-2022/${item}.png`}
									width={640}
									height={640}
									alt={item}
									className={`${select == i && "opacity-75!" || ""}`}
								/>
							</motion.div>
						</AnimatePresence>
					)}
				/>
			</div>
		</article>
	);
}

export default PageOktobit2022;
