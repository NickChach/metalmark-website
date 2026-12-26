import type { Metadata } from "next";
import { M_PLUS_U } from "next/font/google";
import "./globals.css";

const bodyFont = M_PLUS_U({
	weight: ["300", "400", "700"],
	subsets: ["latin"],
	adjustFontFallback: false,
});

export const metadata: Metadata = {
	title: "Metalmark — TypeScript change impact analysis for AI coding agents",
	description: "Give AI coding agents and developers compiler-backed insights into TypeScript dependencies. Trace impact, simulate refactors and prioritise tests before changing code.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={bodyFont.className}>
			<body id="top">{children}</body>
		</html>
	);
}
