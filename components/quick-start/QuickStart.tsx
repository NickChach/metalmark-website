import CopyCommand from "@/components/copy-command/CopyCommand";
import styles from "./quick-start.module.css";

export default function QuickStart() {
  return (
    <section id="start" className={styles.start}>
      <h2>Quick start</h2>
      <p>
        The public preview runs on Linux with Node.js 26.x, starting at 26.15.1.
      </p>
      <h3>Explore the sample project</h3>
      <CopyCommand command="npx metalmark@preview -visualiser -sample" />
      <p>
        Open the local URL printed in your terminal. Press Ctrl+C to stop the
        visualiser.
      </p>
      <h3>Map your own project</h3>
      <p>Run this from the directory containing your tsconfig.json file.</p>
      <CopyCommand command="npx metalmark@preview -visualiser" />
    </section>
  );
}
