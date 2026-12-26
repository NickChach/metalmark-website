import Link from "next/link";
import styles from "./coding-agents.module.css";

export default function CodingAgents() {
  return (
    <section className={styles.agents}>
      <h2>Built for coding agents</h2>
      <div>
        <p>
          AI coding agents are writing more code, working across more files and
          making increasingly complex decisions. Understanding the consequences
          of those decisions is just as important as generating the code itself.
        </p>
        <p>
          Metalmark uses the TypeScript compiler to map relationships across your
          project. Agents can query that knowledge directly, investigate
          dependencies and simulate changes in memory before committing to an
          implementation.
        </p>
        <p>
          Everything runs locally. Every analysis returns structured JSON.
          No API keys, MCP server or dedicated integration required.
        </p>
        <Link href="/docs#ai-coding-agents">Using Metalmark with AI coding agents&nbsp;→</Link>
      </div>
    </section>
  );
}
