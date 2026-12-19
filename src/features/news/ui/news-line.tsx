import { Post } from "@/entities/Post";
import useQueryPosts from "../lib/query-posts";

const NewsLine: React.FC = () => {
	const query = useQueryPosts();

	if (query?.isLoading)
		return null;

	return (
		<marquee
			direction="left"
			loop="infinite"
			className="fixed bottom-0 bg-back text-lg text-text z-150 flex flex-row gap-4"
		>
			{query?.data?.items?.map?.((post: Post, i: number) => (
				<span
					key={i}
					className="text-nowrap pr-4"
				>
					{post?.content}
				</span>
			))}
		</marquee>
	);
}

export default NewsLine;
