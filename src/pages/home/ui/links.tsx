"use client";

import Link from "next/link";
import { Button } from "@/shared/ui";
import {
	SiBluesky,
	SiDeviantart,
	SiGithub,
	SiItchdotio,
	SiNewgrounds,
	SiPinterest,
	SiTelegram,
  SiYoutube
} from "react-icons/si";
import ProfileLink from "./link";

const Links: React.FC = () => {
	return (
		<div className="flex flex-col gap-4 flex-wrap justify-center items-center w-full">
			<ProfileLink
				icon={<SiTelegram />}
				title="Telegram"
				href="https://t.me/wmgcat"
			/>
			<ProfileLink
				icon={<SiBluesky />}
				title="Bluesky"
				href="https://bsky.app/profile/wmgcat.bsky.social"
			/>
			<hr />
			<ProfileLink
				icon={<SiYoutube />}
				title="Youtube"
				href="https://www.youtube.com/@wmgcat"
			/>
			<ProfileLink
				icon={<SiGithub />}
				title="Github"
				href="https://github.com/wmgcat"
			/>
			<ProfileLink
				icon={<SiNewgrounds />}
				title="Newgrounds"
				href="https://wmgcat.newgrounds.com"
			/>
			<ProfileLink
				icon={<SiItchdotio />}
				title="Itch.io"
				href="https://wmgcat.itch.io"
			/>
			<ProfileLink
				icon={<SiDeviantart />}
				title="Deviantart"
				href="https://www.deviantart.com/wmgcat"
			/>
			<ProfileLink
				icon={<SiPinterest />}
				title="Pinterest"
				href="https://www.pinterest.com/wmgcat"
			/>
		</div>
	);
};

export default Links;
