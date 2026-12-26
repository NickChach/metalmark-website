import Link from "next/link";
import ExternalLink from "@/components/external-link/ExternalLink";
import CopyCommand from "@/components/copy-command/CopyCommand";
import type { Chapter } from "./types";

export const gettingStarted = {
  title: "Getting started",
  topics: [
    {
      id: "introduction",
      title: "Introduction",
      content: (
        <>
          <p>Metalmark helps developers and <Link href="#ai-coding-agents">AI coding agents</Link> find what depends on a TypeScript symbol and
          predict what a change could break. It uses the TypeScript compiler API to build a symbol-level dependency graph. Its counterfactual
          refactoring experiments let you try changes in a virtual filesystem and compare compiler diagnostics before editing any files.</p>
          <p>The CLI runs locally and returns structured JSON reports. The optional visualiser lets you explore the same analysis interactively. See the{" "}
          <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/whitepaper.md">technical whitepaper</ExternalLink> for the architecture and roadmap.</p>
          <ul>
            <li><Link href="#symbols">Discover symbols</Link> and <Link href="#graph">trace dependencies</Link> across files.</li>
            <li><Link href="#find-affected-symbols-or-files">Find affected callers and components</Link> and follow each path to its source.</li>
            <li><Link href="#try-a-source-transformation">Try a refactor in memory</Link> to see which compiler errors and dependencies change.</li>
            <li><Link href="#compare-git-snapshots">Compare Git snapshots</Link> or review a proposed patch.</li>
            <li><Link href="#prioritise-tests">Prioritise tests</Link> for a symbol or a set of changes.</li>
            <li><Link href="#detect-circular-dependencies">Detect circular dependencies</Link>.</li>
            <li><Link href="#visualiser">Explore the dependency graph</Link> in a local dashboard.</li>
            <li>Trace dependencies in <Link href="#vue">Vue templates</Link> and <Link href="#mdx-dependencies">MDX documents</Link>.</li>
            <li><Link href="#ai-coding-agents">Use Metalmark with an AI coding agent</Link> through the CLI or the Metalmark skill.</li>
          </ul>
        </>
      ),
    },
    {
      id: "installation",
      title: "Installation",
      content: (
        <>
          <p>The current preview is available on <strong>Linux only</strong>.</p>
          <p>CLI options and JSON reports may change between preview releases. Static analysis can miss dependencies that depend on runtime values. If a
          result looks wrong, <ExternalLink href="https://github.com/NickChach/metalmark/issues">open an issue</ExternalLink> with the command you ran, a minimal example and the
          result you expected.</p>
          <h3>Requirements</h3>
          <ul>
            <li>Use <strong>Node.js 26.x</strong> starting with 26.15.1 (<code>&gt;=26.15.1 &lt;27</code>).</li>
            <li>Keep npm optional dependencies enabled. Metalmark uses TypeScript <code>7.1.2</code>, which loads a native compiler for your platform.</li>
            <li>Git comparisons require Git and a repository with at least one commit. You can explore a project without Git.</li>
          </ul>
          <h3>Run the preview</h3>
          <p>To try the preview without adding it to a project, use npx.</p>
          <CopyCommand command="npx metalmark@preview -help" />
          <p>To share Metalmark with your team, install it as a development dependency in the project root.</p>
          <CopyCommand command="npm install --save-dev metalmark@preview" />
          <CopyCommand command="npx metalmark -help" />
          <p>To use the same executable across projects, install it globally.</p>
          <CopyCommand command="npm install --global metalmark@preview" />
          <CopyCommand command="metalmark -help" />
          <p>The <Link href="#quick-start">quick start</Link> uses <code>npx metalmark@preview</code>. For the other examples, use <code>npx metalmark</code> with a local installation or{" "}
          <code>metalmark</code> with a global installation.</p>
        </>
      ),
    },
    {
      id: "quick-start",
      title: "Quick start",
      content: (
        <>
          <p>Try the bundled demo from any directory.</p>
          <CopyCommand command="npx metalmark@preview -visualiser -sample" />
          <p>Open the local URL printed in your terminal. Press Ctrl+C to stop the dashboard.</p>
          <p>To explore your own project, run this from the directory containing <code>tsconfig.json</code>.</p>
          <CopyCommand command="npx metalmark@preview -visualiser" />
          <p>To see which files TypeScript loaded, print the project report as JSON.</p>
          <CopyCommand command="npx metalmark@preview -inspect" />
        </>
      ),
    },
    {
      id: "visualiser",
      title: "Local dashboard",
      content: (
        <>
          <p>From a TypeScript project, run</p>
          <CopyCommand command="metalmark -visualiser" />
          <p>Open the URL printed in the terminal, normally <ExternalLink href="http://127.0.0.1:3000">http://127.0.0.1:3000</ExternalLink>. The explorer opens for the current project
          even if the working tree is clean or the project has no Git repository.</p>
          <ul>
            <li><strong>Explorer</strong> shows the source files loaded from the selected tsconfig. Expand a folder and file or search for a symbol, file path or kind.
            Select a declaration to focus its graph. Select File dependencies to see module relationships.</li>
            <li><strong>Dependencies</strong> follows outgoing edges. <strong>Dependents</strong> follows incoming edges. <strong>Both</strong> shows the two traversals together. Depth starts
            at one hop. Choose a higher depth or All to follow longer paths. Arrows point towards dependencies.</li>
            <li>Select a graph node to inspect its shortest path and source locations. Choose Explore in the inspector to centre the graph on that node.
            Back and Forward revisit earlier selections and views.</li>
            <li><strong>Cycles</strong> lists circular dependencies across the whole project. Select a member to explore it.</li>
            <li><strong>Changes</strong> compares HEAD with the working tree when Git has at least one commit. A, M and D indicate added, modified and deleted
            declarations. Select a change to inspect its impact or switch to Git diff. Deleted declarations remain in Changes.</li>
          </ul>
          <p>Metalmark serves the prebuilt interface on <code>127.0.0.1</code>. Its local API analyses the project selected at startup. The graph loads first so you
          can explore while the Git comparison runs. Reload the page to analyse the latest files. Expand diagnostic notices to inspect errors and
          warnings. Press Ctrl+C to stop the server. Use <code>metalmark -visualiser -project ./desktop/tsconfig.json -port 4000</code> to choose a project and
          port. Run <code>metalmark -visualiser -sample</code> for the demo.</p>
        </>
      ),
    },
    {
      id: "ai-coding-agents",
      title: "AI coding agents",
      content: (
        <>
          <p>An AI coding agent can use Metalmark to trace dependencies and check a proposed change before editing your files.</p>
          <p>If your agent supports skills, install the <ExternalLink href="https://github.com/NickChach/nc-stack/tree/main/skills/metalmark">Metalmark skill</ExternalLink> from
          nc-stack. It guides the agent through tracing dependencies, identifying affected tests and simulating refactors in memory. See the{" "}
          <ExternalLink href="https://github.com/NickChach/nc-stack#metalmark-setup">setup instructions and example prompt</ExternalLink>.</p>
          <p>An agent with terminal access can query Metalmark directly. It needs no dedicated integration, MCP server or API key. For example, before
          changing a function&apos;s return type, the agent can find its callers and check which ones would need to handle the new type.</p>
          <div tabIndex={0} role="region" aria-label="AI coding agents reference">
            <table>
              <thead>
                <tr>
                  <th>Question</th>
                  <th>CLI options</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Which symbols does this project contain?</td>
                  <td><Link href="#symbols"><code>-symbols</code></Link></td>
                </tr>
                <tr>
                  <td>Where does one function call another?</td>
                  <td><Link href="#resolve-calls"><code>-calls</code></Link></td>
                </tr>
                <tr>
                  <td>What depends on this symbol, directly or indirectly?</td>
                  <td><Link href="#find-affected-symbols-or-files"><code>-impact -symbol &lt;id&gt;</code></Link></td>
                </tr>
                <tr>
                  <td>Which test files call it directly?</td>
                  <td><Link href="#find-affected-symbols-or-files"><code>-impact -symbol &lt;id&gt; -edge-kind TESTS</code></Link></td>
                </tr>
                <tr>
                  <td>Which tests should I run first for my edits?</td>
                  <td><Link href="#prioritise-tests"><code>-tests -base HEAD -head WORKTREE</code></Link></td>
                </tr>
                <tr>
                  <td>Would a new return type introduce compiler errors?</td>
                  <td><Link href="#try-a-source-transformation"><code>-experiment -symbol &lt;id&gt; -return-type &lt;type&gt;</code></Link></td>
                </tr>
                <tr>
                  <td>Which declarations changed and who depends on them?</td>
                  <td><Link href="#compare-git-snapshots"><code>-diff -base HEAD -head WORKTREE</code></Link></td>
                </tr>
                <tr>
                  <td>Which dependencies form cycles?</td>
                  <td><Link href="#detect-circular-dependencies"><code>-cycles</code></Link></td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Example workflow</h3>
          <ol>
            <li><strong>Investigate.</strong> Find the symbol ID in <code>-symbols</code>. Follow the paths in <code>-impact</code> to the relevant files and lines.</li>
            <li><strong>Simulate.</strong> Run <code>-experiment</code> and inspect <code>introducedDiagnostics</code>, <code>resolvedDiagnostics</code> and <code>graphDelta</code>. A successful exit means the
            experiment produced a report. The proposed edit can still introduce errors.</li>
            <li><strong>Implement.</strong> Read the affected code, then edit the declaration and any callers that need to change.</li>
            <li><strong>Review.</strong> Compare <code>HEAD</code> with <code>WORKTREE</code> using <code>-diff</code>. Check for unexpected changes and affected dependents.</li>
            <li><strong>Validate.</strong> Use <code>-tests</code> with a config that includes the tests. Review the paths and warnings, then run the project&apos;s typecheck and
            tests. Static analysis can miss dependencies resolved at runtime.</li>
          </ol>
          <h3>Example from Metalmark itself</h3>
          <p>What would happen if <code>relativeSourcePath</code> could return <code>undefined</code>? Run these commands from the Metalmark repository root.</p>
          <CopyCommand command="symbol='function:src/graph/source-identity.ts#relativeSourcePath'" />
          <CopyCommand command={"npx metalmark@preview -impact -symbol \"$symbol\" -edge-kind CALLS -max-depth 1"} />
          <CopyCommand command={"npx metalmark@preview -experiment -symbol \"$symbol\" -return-type 'string | undefined'"} />
          <p>At <ExternalLink href="https://github.com/NickChach/metalmark/tree/1dec9af2edbf186e1f7baa6f1fbbe8227cd91482">commit <code>1dec9af</code></ExternalLink>, the first command found seven
          direct callers. The second reported 17 new TypeScript diagnostics without changing any files. One diagnostic pointed to{" "}
          <ExternalLink href="https://github.com/NickChach/metalmark/blob/1dec9af2edbf186e1f7baa6f1fbbe8227cd91482/src/analysis/git/git-diff.ts#L113"><code>paths.add(node.file)</code></ExternalLink>
          in the Git diff code. The set accepts only strings, so the agent needs to check how a missing path should be handled there.</p>
        </>
      ),
    },
  ],
} satisfies Chapter;
