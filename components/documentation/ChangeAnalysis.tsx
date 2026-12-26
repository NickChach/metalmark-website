import Link from "next/link";
import CopyCommand from "@/components/copy-command/CopyCommand";
import type { Chapter } from "./types";

export const changeAnalysis = {
  title: "Change analysis",
  topics: [
    {
      id: "find-affected-symbols-or-files",
      title: "Impact analysis",
      content: (
        <>
          <CopyCommand command="metalmark -impact -symbol 'function:src/graph/source-identity.ts#relativeSourcePath'" />
          <p>Use IDs from <code>symbols</code> or <code>graph</code>. To find files that directly import Next.js, use <code>-symbol package:next -edge-kind IMPORTS -max-depth 1</code>.
          Repeat <code>-symbol</code> to query several targets together. The JSON lists the targets in <code>targetIds</code> and each other reachable node once in{" "}
          <code>dependents</code>. A distance of 1 means a direct dependent. Use <code>-max-depth 1</code> for direct dependents only, or omit the limit to follow all
          reachable dependencies.</p>
          <p>Use <code>-edge-kind TESTS</code> to find test files that call a selected symbol directly. Combine it with <code>-edge-kind CALLS</code> to follow calls through
          helpers or application entry points.</p>
          <p>Each dependent includes its minimum <code>distance</code>, the <code>targetId</code> it reaches, and one shortest <code>path</code> of graph edges with source evidence,
          ordered from the dependent to that target. If a hop has more than one relationship kind, its <code>parallelEdges</code> array contains the other edges
          between the same two symbols, each with its own evidence. For example, a JSX component binding can have both a <code>READS</code> and a <code>RENDERS</code> edge
          on a single hop. When several paths are equally short, Metalmark picks one using the sorted target IDs and graph edge order.</p>
          <p>An empty impact set means the selected traversal found no dependents in the recorded graph. Use <code>calls -include-unresolved</code> to see unlinked
          invocation sites in the selected TypeScript project. The impact report describes dependencies recorded by the graph.</p>
          <ul>
            <li>Repeat <code>-edge-kind &lt;kind&gt;</code> to traverse only the selected relationship kinds. For example, use{" "}
            <code>-edge-kind CALLS -edge-kind TYPE_DEPENDS_ON</code> to include both kinds. The report lists the selected kinds in <code>edgeKinds</code>. Distances, path
            evidence, and parallel edges reflect that selection.</li>
            <li>Use <code>-per-target</code> to get a <code>byTarget</code> array with one <code>&#123; targetId, dependents &#125;</code> group per selected node. Each group has its own shortest
            paths and distances. Selected nodes can appear along a path and are excluded from the dependent lists.</li>
            <li>Use <code>-no-paths</code> to omit <code>path</code> from each dependent and report its ID, distance, and target. This keeps the report small for long chains of
            dependents.</li>
          </ul>
          <p>These options can be combined with one another and with <code>-max-depth</code>.</p>
        </>
      ),
    },
    {
      id: "prioritise-tests",
      title: "Test selection",
      content: (
        <>
          <p>Use a project that includes both application and test sources. For example, from Metalmark&apos;s repository root, run</p>
          <CopyCommand command="metalmark -tests -project test/tsconfig.json -symbol 'function:../src/graph/dependency-traversal.ts#findDependents'" />
          <CopyCommand command="metalmark -tests -project test/tsconfig.json" />
          <CopyCommand command="metalmark -tests -project test/tsconfig.json -base HEAD -head INDEX" />
          <p>Repeat <code>-symbol</code> to investigate multiple targets without Git. Copy IDs from <code>-symbols</code> using the same project config. Without <code>-symbol</code>,
          Metalmark compares HEAD with the working tree by default. It accepts the same <code>-base</code>, <code>-head</code> and <code>-patch</code> options as{" "}
          <Link href="#compare-git-snapshots">Git comparisons</Link>. Choose either symbols or a Git comparison.</p>
          <p>The JSON report lists the selected or changed declarations in <code>targetIds</code>. Each entry in <code>tests</code> has a config-relative <code>file</code>, minimum{" "}
          <code>distance</code> and one reason per reachable target in <code>reasons</code>. Direct tests come first, followed by tests through helpers or other
          dependencies. Equal distances are ordered by file path. Each reason includes a shortest <code>path</code> beginning with a recognised <code>TESTS</code> edge,
          with evidence for every hop. An import or a call in a skipped test alone cannot qualify a file.</p>
          <p>In Git mode, <code>snapshot</code> identifies where each reason was found. The shorter path wins and ties favour the head. Baseline evidence can
          identify a path or test file that has since been deleted. Check <code>diagnostics.baseline</code> and <code>diagnostics.head</code> for problems in either
          snapshot. Symbol queries report diagnostics in a single array.</p>
          <p>Metalmark ranks files without executing tests. Review <code>warnings</code> if the config excludes tests or the analysis is incomplete. The report is
          always <code>advisory</code>. Empty results and missing files give no assurance that other tests can safely be skipped.</p>
        </>
      ),
    },
    {
      id: "compare-git-snapshots",
      title: "Git comparisons",
      content: (
        <>
          <CopyCommand command="metalmark -diff -base HEAD -head WORKTREE" />
          <CopyCommand command="metalmark -diff -base HEAD -head INDEX" />
          <CopyCommand command="metalmark -diff -base HEAD^ -head HEAD" />
          <CopyCommand command="metalmark -diff -base main -head candidate" />
          <CopyCommand command="metalmark -diff -base HEAD -patch ./proposal.patch" />
          <p>The default comparison is HEAD to the working tree. <code>INDEX</code> includes staged changes. <code>WORKTREE</code> includes staged, unstaged, and non-ignored
          untracked source changes. Two Git revisions are compared at their named endpoints. Metalmark applies proposed patches to isolated Git state
          and uses the currently installed dependencies when analysing both snapshots.</p>
          <p>With <code>-run-external-code</code>, Metalmark checks both snapshots before running a mapper. Mapper registrations, including inherited options, must
          match the selected local project&apos;s registrations. Mapper-enabled snapshots require package names and locally installed dependencies.
          Metalmark refuses comparisons with registrations in only one snapshot, path-based mapper registrations and snapshots supplying their own{" "}
          <code>node_modules</code> files. With execution disabled, differing registrations produce a <code>MAPPER_CONFIGURATION_CHANGED</code> warning in the head
          diagnostics.</p>
          <p>The JSON report lists added, modified, and deleted declarations in <code>changes</code>. Declarations retain their graph IDs, so a renamed or moved
          declaration can appear as a deletion and an addition. Each dependent has its minimum distance across the snapshots and a shortest path for
          each snapshot where it reaches the declaration. Source locations are relative to the project configuration.</p>
          <p>Metalmark compares parsed declaration syntax and the dependencies resolved at each token. Redirecting an import can mark its caller as
          modified even when the caller&apos;s text stays the same. This applies to relationships that the graph resolves. Ordinary comments and spacing
          between tokens are ignored. Changes to literal text, statement boundaries and TypeScript suppression directives can still count. Check{" "}
          <code>diagnostics.baseline</code> and <code>diagnostics.head</code> for problems in either snapshot.</p>
        </>
      ),
    },
    {
      id: "select-a-git-snapshot",
      title: "Graph snapshots",
      content: (
        <>
          <CopyCommand command="metalmark -graph -revision HEAD" />
          <CopyCommand command="metalmark -graph -revision HEAD~1 -project packages/app/tsconfig.json" />
          <CopyCommand command="metalmark -graph -revision main" />
          <CopyCommand command="metalmark -graph -revision INDEX" />
          <CopyCommand command="metalmark -graph -revision WORKTREE -include-unresolved" />
          <CopyCommand command="metalmark -graph -base HEAD -patch ./proposal.patch" />
          <p>Without a selector, Metalmark reads the project on disk and requires no Git repository. Use a branch, commit hash or
          Git tree expression for history. <code>INDEX</code> reads staged contents. <code>WORKTREE</code> includes unstaged edits and non-ignored
          untracked files. A patch uses an isolated index and object directory with <code>HEAD</code> as the default base. Use a Git revision
          as its base. The patch and revision selectors are mutually exclusive.</p>
          <p>Selected reports add <code>snapshot</code> with the repository name and requested <code>revision</code> (plus its resolved <code>tree</code> for history),
          or <code>base</code>, <code>baseTree</code> and <code>patch</code> for a proposal. Index, working files and patch contents can change between runs.
          The project path defaults to <code>tsconfig.json</code> in the current directory and must exist in the selected snapshot.
          Directory symlinks in project paths, source files and inherited configuration inside the repository come from that snapshot. Locally installed dependencies
          and the current compiler can affect historical results. Mapper execution requires explicit trust, matching local
          registrations and locally installed packages. Check each graph&apos;s diagnostics for differences in coverage.</p>
          <p>Use two graph reports to compare import forms or files with no declarations. The declaration-based <code>-diff</code> can have
          an empty change list for an import-only edit.</p>
        </>
      ),
    },
    {
      id: "try-a-source-transformation",
      title: "Virtual refactoring",
      content: (
        <>
          <p>For a function named <code>getUser</code> in <code>src/user.ts</code>, check what would happen if the return type allowed <code>null</code>.</p>
          <CopyCommand command="metalmark -experiment -symbol 'function:src/user.ts#getUser' -return-type 'User | null'" />
          <p>Use the ID from <code>symbols</code> and supply a TypeScript return type in the selected function&apos;s scope. The return-type transformation accepts
          top-level TypeScript function declarations with a single signature. It replaces the existing annotation or inserts one when the return type
          is inferred. Metalmark typechecks the edit in memory without writing to disk. If the selected configuration enables <code>noCheck</code>, the command
          exits with status 1 and asks you to enable semantic checking.</p>
          <h3>Supported transformations</h3>
          <p>Select one transformation for each <code>experiment</code> invocation.</p>
          <div tabIndex={0} role="region" aria-label="Virtual refactoring reference">
            <table>
              <thead>
                <tr>
                  <th>Options</th>
                  <th>Effect</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>-symbol &lt;id&gt; -return-type &lt;type&gt;</code></td>
                  <td>Add or replace the return annotation of a top-level TypeScript function with a single declaration.</td>
                </tr>
                <tr>
                  <td><code>-symbol &lt;id&gt; -delete-function</code></td>
                  <td>Delete a top-level TypeScript function with a single declaration.</td>
                </tr>
                <tr>
                  <td><code>-symbol &lt;id&gt; -parameters &lt;list&gt;</code></td>
                  <td>Replace a function&apos;s parameters. Supply the list without the enclosing parentheses. Use <code>-parameters &apos;&apos;</code> for an empty list.</td>
                </tr>
                <tr>
                  <td><code>-symbol &lt;id&gt; -interface-property &lt;name&gt; -property-type &lt;type&gt;</code></td>
                  <td>Add a required property to a top-level interface or change the type of an existing property. An existing property&apos;s optional and readonly modifiers are preserved.</td>
                </tr>
                <tr>
                  <td><code>-remove-import &lt;file&gt;:&lt;line&gt;:&lt;column&gt;</code></td>
                  <td>Remove the static ES import starting at the given one-based position. Paths are relative to the selected tsconfig directory.</td>
                </tr>
                <tr>
                  <td><code>-symbol &lt;id&gt; -rename &lt;name&gt; [-mode &lt;mode&gt;]</code></td>
                  <td>Rename a named top-level function. Coordinated mode updates statically resolved references, named imports, and re-exports while preserving explicit aliases.</td>
                </tr>
                <tr>
                  <td><code>-symbol &lt;id&gt; -move-to &lt;file&gt; [-mode &lt;mode&gt;]</code></td>
                  <td>Move a directly exported named function with a body into an existing TypeScript module in the selected project. Paths are relative to the selected tsconfig directory.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Rename and move restrictions</h3>
          <p>Rename and move default to <code>-mode isolated</code>. Add <code>-mode coordinated</code> to update references along with the declaration. The target declaration
          must be in TypeScript. Coordinated experiments can also edit JavaScript consumers included in the compiler program through <code>allowJs</code>.
          Coordinated moves redirect direct named imports and re-exports while retaining runtime imports of the original module for initialization.
          They carry referenced imports to the destination and leave the original module forwarding the export for namespace imports and other
          indirect consumers. They reject moves with private module dependencies, conflicting destination bindings, merged function declarations, or{" "}
          <code>import.meta</code> references. They also reject references to the CommonJS <code>__filename</code> global anywhere and module-relative imports,{" "}
          <code>require.resolve()</code>, or <code>__dirname</code> when changing directories. A coordinated rename that would change a reference&apos;s binding exits with an
          error.</p>
        </>
      ),
    },
    {
      id: "experiment-reports",
      title: "Experiment reports",
      content: (
        <>
          <p>The JSON report includes <code>configPath</code> and transformation details, along with <code>introducedDiagnostics</code>, <code>resolvedDiagnostics</code>, and{" "}
          <code>graphDelta</code>. Introduced diagnostics use positions from the edited snapshot. Resolved diagnostics use positions from the baseline.{" "}
          <code>graphDelta</code> lists <code>addedNodeIds</code>, <code>removedNodeIds</code>, <code>addedEdges</code>, and <code>removedEdges</code>. Edges are identified by their <code>from</code>, <code>kind</code>, and{" "}
          <code>to</code> fields, so a change in source location alone leaves the edge intact. The command exits with status 0 when the experiment produces a
          report, including when the proposed change introduces compiler errors.</p>
          <p>Add <code>-include-graph</code> to any supported experiment to get the complete edited project under <code>graph</code>. For example,</p>
          <CopyCommand command="metalmark -experiment -symbol 'function:src/load.ts#load' -move-to src/service.ts -include-graph -include-unresolved" />
          <p>The embedded report has the same fields as <code>-graph</code>, including unchanged relationships, signatures, inferred types
          and applicable diagnostics. Compare its evidence with the original graph even when <code>graphDelta</code> is empty.{" "}
          <code>-include-unresolved</code> requires <code>-include-graph</code> here. Expanded reports use more memory and produce more JSON.
          Omit both flags for the compact report. The edited files stay in the virtual filesystem.</p>
          <p>The return-type command reports <code>returnType</code>. The other transformations report an <code>operation</code> and the selected target and arguments
          alongside the diagnostic and graph changes. Run <code>npm run audit -- phase-ii</code> to check the experiments against the pinned compiler and
          dependency graphs from manually edited fixtures.</p>
        </>
      ),
    },
  ],
} satisfies Chapter;
