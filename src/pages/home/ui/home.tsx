"use client";

import {
	Button,
	ContentBlock
} from "@/shared/ui";
import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import Profile from "./profile";
import Projects from "./projects";
import GamesList from "@/features/games-list";
import ArtsList from "@/features/arts-list";
import PostsList from "@/features/posts-list";
import { useHeader } from "@/features/header-titles";
import { useEffect } from "react";

const Home: React.FC = () => {
	useEffect(() => {
		useHeader.getState().setTitle("");
	}, []);

	return (
		<>
			<Profile />
			<Projects />
			<div className="grid gap-4 grid-cols-12 max-lg:grid-cols-1">
				<ContentBlock
					className="col-span-7 max-lg:col-span-12"
					extend={(
						<Link href="/blog">
							<Button variant="second">
								Blog
								<LuChevronRight />
							</Button>
						</Link>
					)}
				>
					<PostsList count={3} />
				</ContentBlock>
				<ContentBlock
					className="col-span-5 max-lg:col-span-12"
					extend={(
						<Link href="/games">
							<Button variant="second">
								Games
								<LuChevronRight />
							</Button>
						</Link>
					)}
				>
					<GamesList count={6} />
				</ContentBlock>
				<ContentBlock
					className="col-span-12"
					extend={(
						<Link href="/arts">
							<Button variant="second">
								Arts
								<LuChevronRight />
							</Button>
						</Link>
					)}
				>
					<ArtsList count={10} />
				</ContentBlock>
			</div>
		</>
	);
}

export default Home;
