import Link from "next/link";
import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
	return (
		<footer className={`wrap ${styles.footer}`}>
			<Link href="#top">Metalmark ↑</Link>
			<span className={styles.credit}>
				<span>Built by</span>{" "}
				<ExternalLink href="https://www.nickchachlioutis.gr">Nova Constant</ExternalLink>
			</span>
			<Link href="/docs#ai-coding-agents">
				AI coding agents
			</Link>
			<ExternalLink href="https://www.npmjs.com/package/metalmark">
				npm
			</ExternalLink>
		</footer>
	);
}
