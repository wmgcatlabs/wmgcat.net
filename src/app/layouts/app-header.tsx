import { useHeader } from "@/features/header-titles";
import { NewsLine } from "@/features/news";
import { Header } from "@/shared/ui";

const AppHeader: React.FC = () => {
	const title = useHeader((state) => state.title);

	return (
		<>
			<NewsLine />
			<Header title={title} />
		</>
	);
}

export default AppHeader;
