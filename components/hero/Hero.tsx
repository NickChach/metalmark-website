import CopyCommand from "@/components/copy-command/CopyCommand";
import Image from "next/image";
import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <ExternalLink
          className={styles.preview}
          href="https://www.npmjs.com/package/metalmark"
        >
          Public preview
        </ExternalLink>
        <h1>
          See beyond <span>the diff</span>
        </h1>
        <p>
          Metalmark maps dependencies in your TypeScript project so you can
          trace affected code and test refactors before editing a file.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#start">
            Get started
          </a>
          <CopyCommand command="npm i -D metalmark@preview" />
        </div>
      </div>
      <div className={styles.art} aria-hidden="true">
        <Image src="/butterfly.svg" alt="" width={640} height={500} priority />
      </div>
    </section>
  );
}
