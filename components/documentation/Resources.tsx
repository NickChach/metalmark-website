import ExternalLink from "@/components/external-link/ExternalLink";
import CopyCommand from "@/components/copy-command/CopyCommand";
import type { Chapter } from "./types";

export const resources = {
  title: "Resources",
  topics: [
    {
      id: "troubleshooting",
      title: "Troubleshooting",
      content: (
        <>
          <div tabIndex={0} role="region" aria-label="Troubleshooting reference">
            <table>
              <thead>
                <tr>
                  <th>Symptom</th>
                  <th>What to check</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>npm reports <code>EBADPLATFORM</code> for Metalmark</td>
                  <td>Run the preview on Linux. Windows and macOS are currently unsupported.</td>
                </tr>
                <tr>
                  <td>npm reports <code>EBADENGINE</code></td>
                  <td>Run <code>node --version</code> and check that your Node.js version satisfies <code>&gt;=26.15.1 &lt;27</code>.</td>
                </tr>
                <tr>
                  <td>TypeScript cannot resolve <code>@typescript/typescript-…</code> or find its executable</td>
                  <td>Check that TypeScript supports your OS and CPU. If you omitted optional dependencies, reinstall with <code>--include=optional</code>. For npx, try <code>npx --include=optional metalmark@preview -inspect</code> in your project.</td>
                </tr>
                <tr>
                  <td>Metalmark cannot find <code>tsconfig.json</code></td>
                  <td>Run from the project directory or pass <code>-project ./path/to/tsconfig.json</code>.</td>
                </tr>
                <tr>
                  <td>The dashboard port is busy (<code>EADDRINUSE</code>)</td>
                  <td>Add <code>-port 0</code> to let the system choose an available port, then open the printed URL.</td>
                </tr>
                <tr>
                  <td>Git comparison is unavailable</td>
                  <td>Check that <code>git --version</code> and <code>git rev-parse --verify HEAD</code> succeed in the project directory.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: "development",
      title: "Build from source",
      content: (
        <>
          <p>Start in the <ExternalLink href="https://github.com/NickChach/metalmark">Metalmark repository</ExternalLink>.</p>
          <p>The repository pins Node.js 26.15.1 in <code>.nvmrc</code> for development and testing. Run <code>nvm use</code> in the repository root to select that version,
          then install the dependencies and build once.</p>
          <CopyCommand command="npm ci" />
          <CopyCommand command="npm ci --prefix visualiser" />
          <CopyCommand command="npm run build" />
          <CopyCommand command="./dist/metalmark -help" />
          <p>The build produces <code>dist/metalmark</code>. To run it from any project, put the absolute path to <code>dist</code> on your PATH or link the executable into an
          existing PATH directory. For example, on Linux with <code>~/.local/bin</code> on PATH, run this once from the Metalmark checkout.</p>
          <CopyCommand command={"ln -s \"$PWD/dist/metalmark\" \"$HOME/.local/bin/metalmark\""} />
          <p>Rebuilding updates the linked command. Keep the checkout and its dependencies in place. The full build exports the Next.js dashboard to{" "}
          <code>dist/visualiser</code>. For CLI-only development, skip the visualiser dependency installation and use <code>npm run build:cli</code>. From any TypeScript
          project, run</p>
          <CopyCommand command="metalmark -inspect" />
          <CopyCommand command="metalmark -visualiser" />
          <CopyCommand command="metalmark -help" />
        </>
      ),
    },
    {
      id: "development-checks",
      title: "Development checks",
      content: (
        <>
          <p>Run <code>npm run typecheck</code> and <code>npm test</code> to check the source. Use <code>node src/cli.ts -help</code> to run the CLI directly from source.</p>
          <p>Run <code>npm run audit</code> for the full Vitest suite, Phases I–III and the v0.6.1 test prioritisation and discovery checks. Run one group with{" "}
          <code>npm run audit -- phase-i</code>, <code>phase-ii</code>, <code>phase-iii</code> or <code>tests</code>. The release audit and Phase III require the visualiser dependencies and
          Chromium. Run <code>npm run --silent benchmark:accuracy</code> for the test recommendation benchmark in JSON. Run <code>npm run audit -- phase-iv</code>
          separately to check <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/test/acceptance/README.md#phase-iv-acceptance">Phase IV features in development</ExternalLink>. Unimplemented features fail their
          cases. Run <code>npm run audit -- content-mappers</code> with the <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/test/acceptance/README.md#content-mapper-acceptance">prepared Vue fixture</ExternalLink> to check
          mapper execution, ingestion, source mapping, dependencies, Vue semantics and diagnostics. See the{" "}
          <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/test/acceptance/README.md">acceptance guide</ExternalLink> for setup, focused runs, and sign-off.</p>
          <p>Run <code>npm run check --prefix visualiser</code> to lint and typecheck the visualiser. Use <code>npm run dev --prefix visualiser</code> for Next.js hot reload
          with the sample report. See the <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/visualiser/README.md">visualiser guide</ExternalLink> for the production
          workflow. <code>npm pack</code> runs a clean build before packaging the CLI and dashboard.</p>
        </>
      ),
    },
    {
      id: "licences",
      title: "Licences",
      content: (
        <>
          <p>Metalmark uses the <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/LICENSE">MIT licence</ExternalLink>. The <ExternalLink href="https://github.com/NickChach/metalmark/blob/main/THIRD_PARTY_NOTICES.txt">third-party notices</ExternalLink> cover the libraries and fonts bundled with the
          visualiser.</p>
        </>
      ),
    },
  ],
} satisfies Chapter;
