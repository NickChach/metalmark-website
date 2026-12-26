import Link from "next/link";
import CopyCommand from "@/components/copy-command/CopyCommand";
import Image from "next/image";
import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./hero.module.css";

export default function Hero() {
	return (
		<section className={styles.hero}>
			<div className={styles.intro}>
				<ExternalLink className={styles.preview} href="https://www.npmjs.com/package/metalmark">
					Public preview
				</ExternalLink>
				<h1>
					See beyond <span>the diff</span>
				</h1>
				<p>
					Built for the age of AI-assisted development, Metalmark gives your coding agents compiler-backed dependency analysis,
					change impact predictions and virtual refactoring for your TypeScript codebase.
				</p>
				<div className={styles.actions}>
					<Link className={styles.primary} href="#start">
						Get started
					</Link>
					<CopyCommand command="npm i -D metalmark@preview" />
				</div>
			</div>
			<div className={styles.art} aria-hidden="true">
				<Image src="/butterfly.svg" alt="" width={640} height={500} priority />
			</div>
		</section>
	);
}
