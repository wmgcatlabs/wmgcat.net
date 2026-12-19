import { Button } from "@/shared/ui";
import Link from "next/link";

const ProfileLink: React.FC<{
	href: string;
	icon?: React.ReactElement;
	title?: React.ReactNode;
}> = ({
	href,
	icon,
	title
}) => (
	<Link
		href={href}
		target="_blank"
		className="w-full!"
	>
		<Button
			variant="clear"
			className="w-full! justify-start!"
		>
			{icon}
			{title}
		</Button>
	</Link>
);

export default ProfileLink;
