import { list } from "@/entities/Post";
import { useQuery } from "@tanstack/react-query";

const useQueryPosts = () =>
	useQuery({
		queryKey: [ "news" ],
		queryFn: () =>
			list(0, 5)
	});

export default useQueryPosts;
