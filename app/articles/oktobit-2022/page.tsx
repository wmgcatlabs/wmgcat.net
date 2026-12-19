import { PageOktobit2022 } from "@/pages/articles";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Oktobit 2022",
  description: "20 arts",
	category: "oktobit",
	alternates: {
		canonical: "/articles/oktobit-2022"
	},
	openGraph: {
		type: "website",
		url: "https://wmgcat.net/articles/oktobit-2022",
		description: "20 arts",
		siteName: "Oktobit 2022",
		images: [
			{
				url: "https://wmgcat.net/banner.png",
				alt: "wmgcat.net - Games, arts, and other projects!",
				width: 1200,
				height: 630
			}
		]
	},
	referrer: "strict-origin-when-cross-origin",
	keywords: [
		"pixelart",
		"art",
		"Website",
		"wmgcat",
		"Portfolio"
	],
	creator: "wmgcat",
	robots: {
		index: true,
		follow: true,
		nocache: false
	}
};

export default async function ArticleOktobit2022() {
	return <PageOktobit2022/>;
}
