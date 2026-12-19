"use client";
import { useModal } from "@/shared/lib";
import { Button } from "@/shared/ui";
import Image from "next/image";
import Links from "./links";
import { LuPin } from "react-icons/lu";

const Profile: React.FC = () => (
	<header className="w-full pointer-events-none select-none h-fit">
		<div className="relative -mb-16 bottom-16 flex flex-col items-center z-100">
			<div className="w-28 aspect-square relative">
				<Image
					src="/avatar.png"
					alt="wmgcat icon.png"
					fill
					className="rounded-full border-6 border-back"
				/>
			</div>
			<div className="flex flex-col gap-2 rounded-2xl px-4 py-2 items-center">
				<p className="text-primary font-medium text-2xl">wmgcat</p>
				<p className="text-text text-center text-xl">Web, Gamedev, Artist</p>
			</div>
			<div className="absolute right-0 top-0">
				<Button
					onClick={() => useModal.getState().create(<Links />)}
					className="pointer-events-auto"
					variant="second"
				>
					<LuPin />
				</Button>
			</div>
		</div>
	</header>
);

export default Profile;
