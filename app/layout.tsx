import type { Metadata } from "next";
import { M_PLUS_U } from "next/font/google";
import "./globals.css";

const bodyFont = M_PLUS_U({
	weight: ["300", "400", "700"],
	subsets: ["latin"],
	adjustFontFallback: false,
});

export const metadata: Metadata = {
	title: "Metalmark — TypeScript change impact analysis",
	description: "Trace dependencies and test refactors in your TypeScript project before editing a file.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={bodyFont.className}>
			<body id="top">{children}</body>
		</html>
	);
}
