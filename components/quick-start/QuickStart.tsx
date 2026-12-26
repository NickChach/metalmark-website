import CopyCommand from "@/components/copy-command/CopyCommand";
import ExternalLink from "@/components/external-link/ExternalLink";
import styles from "./quick-start.module.css";

export default function QuickStart() {
  return (
    <section id="start" className={styles.start}>
      <h2>Quick start</h2>
      <p>Metalmark runs locally on Linux with Node.js 26.x, starting at 26.15.1.</p>

      <h3>Install Metalmark</h3>
      <CopyCommand command="npm install --save-dev metalmark@preview" />

      <h3>Inspect your project</h3>
      <p>Run Metalmark from the directory containing your <code>tsconfig.json</code> file.</p>
      <CopyCommand command="npx metalmark -inspect" />

      <h3>Give your agent Metalmark</h3>
      <p>
        Any coding agent with terminal access can use Metalmark directly.
        Install the Metalmark skill to give your agent a workflow for
        investigating dependencies, simulating refactors and validating changes.
      </p>
      <ExternalLink href="https://github.com/NickChach/nc-stack#metalmark-setup">
        Set up your coding agent&nbsp;→
      </ExternalLink>

      <h3>Explore your project in the visualiser</h3>
      <p>
        Run the visualiser from the directory containing your <code>tsconfig.json</code> file.
        Open the local URL printed in your terminal to explore your project’s dependency graph.
      </p>
      <CopyCommand command="npx metalmark -visualiser" />
    </section>
  );
}
