import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
	return (
		<footer className={`wrap ${styles.footer}`}>
			<a href="#top">Metalmark ↑</a>
			<ExternalLink href="https://github.com/NickChach/metalmark#using-metalmark-with-ai-coding-agents">
				AI coding agents
			</ExternalLink>
			<ExternalLink href="https://www.npmjs.com/package/metalmark">
				npm
			</ExternalLink>
		</footer>
	);
}
