import Link from "next/link";
import { Goldman } from "next/font/google";
import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./site-header.module.css";

const goldman = Goldman({ weight: "400", subsets: ["latin"] });

export default function SiteHeader({ docs = false }: { docs?: boolean }) {
	return (
		<header className={styles.header}>
			<div className={`wrap ${styles.bar}`}>
				<Link className={`${styles.brand} ${goldman.className}`} href="/">
					<span className={styles.mark} aria-hidden="true"></span>Metalmark
				</Link>
				<nav aria-label="Main">
					<Link href="/#features">Features</Link>
					<Link href="/#start">Quick start</Link>
					<Link href="/docs" aria-current={docs ? "page" : undefined}>Docs</Link>
				</nav>
				<ExternalLink className={styles.github} href="https://github.com/NickChach/metalmark" aria-label="GitHub">
					<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M12 .5a12 12 0 0 0-3.8 23.38c.6.1.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.31-5.46-1.34-5.46-5.94 0-1.31.47-2.38 1.24-3.22-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.53 11.53 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.93.43.37.81 1.1.81 2.23v3.31c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" />
					</svg>{" "}
					<span>GitHub</span>
				</ExternalLink>
			</div>
		</header>
	);
}
