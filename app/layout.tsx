import type { Metadata } from "next";
import { M_PLUS_U } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const bodyFont = M_PLUS_U({
	weight: ["300", "400", "700"],
	subsets: ["latin"],
	adjustFontFallback: false,
});

export const metadata: Metadata = {
	title: "Metalmark — TypeScript change impact analysis for AI coding agents",
	description:
		"Give AI coding agents and developers compiler-backed insights into TypeScript dependencies. Trace impact, simulate refactors and prioritise tests before changing code.",
	authors: [{ name: "NovaConstant — NickChachlioutis" }],
	keywords: [
		"Metalmark",
		"dev tool",
		"developer tool",
		"TypeScript",
		"AI coding agents",
		"static analysis",
		"dependency analysis",
		"dependency graph",
		"change impact analysis",
		"code impact analysis",
		"virtual refactoring",
		"counterfactual refactoring",
		"TypeScript refactoring",
		"test prioritisation",
		"codebase analysis",
		"CLI tool",
		"open-source",
	],
	robots: {
		index: true,
		follow: true,
		nocache: false,
		googleBot: {
			index: true,
			follow: true,
			"max-snippet": -1,
			"max-image-preview": "large",
			"max-video-preview": -1,
		},
	},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang="en" className={bodyFont.className}>
			<body id="top">{children}</body>
			<Analytics />
			<SpeedInsights />
		</html>
	);
}
