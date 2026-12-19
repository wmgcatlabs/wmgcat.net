"use client";
import Link from "next/link";
import { ContentBlock, Project } from "@/shared/ui";

const Projects: React.FC = () => {
	return (
		<ContentBlock>
			<div className="flex flex-col gap-4">
				<Link
					href="/articles/memorial"
					className="h-full"
				>
					<Project
						title="Memorial"
						description="All my old projects doesn&apos;t make to release"
						image="https://wmgcat.s3.eu-north-1.amazonaws.com/articles/memorial/banner.png"
					/>
				</Link>
				<Link
					href="/articles/oktobit-2022"
					className="h-full"
				>
					<Project
						title="Oktobit 2022"
						description="20 arts"
						image="/articles/oktobit-2022.png"
					/>
				</Link>
			</div>
		</ContentBlock>
	);
};

export default Projects;
