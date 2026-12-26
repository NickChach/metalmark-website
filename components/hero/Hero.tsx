import Link from "next/link";
import CopyCommand from "@/components/copy-command/CopyCommand";
import Image from "next/image";
import styles from "./hero.module.css";

export default function Hero() {
	return (
		<section className={styles.hero}>
			<div className={styles.intro}>
				<span className={styles.eyebrow}>Open-source developer tooling</span>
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
					<div className={styles.install}>
						<CopyCommand command="npm i -D metalmark@preview" />
						<small>Linux only · Node.js 26.15.1+ (26.x)</small>
					</div>
				</div>
			</div>
			<div className={styles.art} aria-hidden="true">
				<Image src="/butterfly.svg" alt="" width={640} height={500} priority />
			</div>
		</section>
	);
}
