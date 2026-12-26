import Image from "next/image";
import Link from "next/link";
import SiteFooter from "@/components/site-footer/SiteFooter";
import SiteHeader from "@/components/site-header/SiteHeader";
import styles from "./page-not-found.module.css";

export default function PageNotFound() {
  return (
    <div className={styles.page}>
      <SiteHeader />
      <main className={`wrap ${styles.content}`}>
        <div className={styles.art} aria-hidden="true">
          4
          <Image src="/butterfly.svg" alt="" width={640} height={500} />
          4
        </div>
        <h1 aria-label="404 — Page not found">Page not found</h1>
        <p>This page may have moved, or the link may be incorrect.</p>
        <div className={styles.actions}>
          <Link className={styles.home} href="/">Back to home</Link>
          <Link href="/docs">Read the docs →</Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
