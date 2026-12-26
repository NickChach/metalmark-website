import Link from "next/link";
import CopyCommand from "@/components/copy-command/CopyCommand";
import type { Chapter } from "./types";

export const frameworks = {
  title: "Frameworks and formats",
  topics: [
    {
      id: "typescript-and-javascript",
      title: "TypeScript and JavaScript",
      content: (
        <>
          <p>Metalmark analyses the files TypeScript loads for your selected <code>tsconfig.json</code>. Enable <code>allowJs</code> to include JavaScript files.{" "}
          <Link href="#inspect">Inspect the project</Link> to check which files the compiler loaded. Some{" "}
          <Link href="#try-a-source-transformation">source transformations</Link> can update JavaScript consumers of a TypeScript declaration in memory.</p>
        </>
      ),
    },
    {
      id: "react-and-jsx",
      title: "React and JSX",
      content: (
        <>
          <p>In TSX and JSX, Metalmark links component tags to local declarations through <code>RENDERS</code> edges. For example, a component that renders{" "}
          <code>&lt;Cart /&gt;</code> depends on the local <code>Cart</code> declaration. Intrinsic elements such as <code>&lt;div&gt;</code> are skipped. The{" "}
          <Link href="#graph">dependency graph</Link> describes which imports and component declarations Metalmark can resolve.</p>
        </>
      ),
    },
    {
      id: "use-a-typescript-content-mapper",
      title: "Content mappers",
      content: (
        <>
          <p>Metalmark leaves external code execution disabled by default. A mapped file may still appear in <code>sourceFiles</code> when its contents have not
          been analyzed. Check <code>diagnostics</code> for incomplete coverage. Use <code>-run-external-code</code> on any project command <strong>only if you trust the project
          and its installed mappers</strong>. The flag permits TypeScript to launch external programs with your user permissions. Metalmark&apos;s in-memory edits
          and Git snapshots do not sandbox a mapper or restrict its own access to the filesystem. The dashboard takes this permission at startup.
          Browser requests cannot enable it.</p>
          <p>See <Link href="#vue">Vue</Link> for a mapper configuration example and the commands to inspect mapped components.</p>
          <p>For registered mappers, <code>-inspect</code> includes a <code>contentMappers</code> array with the package, version when available, status (<code>active</code>, <code>disabled</code>
          or <code>failed</code>), <code>mappedSourceCount</code>, <code>mappedFiles</code> and <code>incompleteFiles</code>. The lists use original paths relative to the selected config. A type
          error in a successfully transformed file still counts as a mapped source. A missing or invalid mapper can stop the command with a
          configuration error. Inspection keeps the configured package name for aliases. If multiple registrations share the same mapper name and
          version and TypeScript cannot distinguish them, inspection reports an ambiguity error.</p>
          <p>Compiler and mapper diagnostics keep their source prefixes. For example, <code>TS2345</code> can identify a bad argument in a Vue template, while{" "}
          <code>vue1</code> identifies an unknown mapper option in the configuration. If a mapper fails to start, inspection lists its affected files in{" "}
          <code>incompleteFiles</code>. A failed transform leaves other successful transforms in <code>mappedFiles</code>. Metalmark warns with <code>MISSING_SOURCE_MAPPING</code>
          when a copied statement contains unmapped code, even if other statements in the file are mapped. It checks the original ranges covered by
          both primary and supplemental compiler files. Entirely generated output can legitimately have no mappings.</p>
          <p>Reports use the original document&apos;s path and one-based UTF-16 locations. Metalmark combines supplemental compiler files with their original
          document, merges repeated evidence and omits generated helpers and imports. Calls require evidence of an authored invocation. A copied
          callee alone does not establish a call. A whole-token reference must resolve to an unambiguous target. Metalmark omits evidence when the
          mapper disables the relevant feature or the source range cannot be established precisely. It also omits inferred types for declarations
          whose initializers or bodies contain generated code.</p>
        </>
      ),
    },
    {
      id: "vue",
      title: "Vue",
      content: (
        <>
          <p>Vue analysis requires a <Link href="#use-a-typescript-content-mapper">TypeScript content mapper</Link>. <strong>Only use <code>-run-external-code</code> if you trust the
          project and its installed mappers.</strong> TypeScript can run external programs with your user permissions.</p>
          <p>Add <code>@vue/content-mapper</code> to the <code>devDependencies</code> of the Vue project you&apos;re analysing. Metalmark never installs a mapper.
          Run this command from the root of that Vue project.</p>
          <CopyCommand command="npm install --save-dev @vue/content-mapper" />
          <p>Register the mapper at the top level of the project&apos;s tsconfig and make sure the project includes the Vue sources.
          This example targets Vue 3.5.</p>
          <pre><code>{"{\n\t\"contentMappers\": [{ \"package\": \"@vue/content-mapper\", \"extensions\": [\".vue\"], \"options\": { \"target\": 3.5 } }],\n\t\"include\": [\"src/**/*\"]\n}"}</code></pre>
          <CopyCommand command="metalmark -inspect -project ./tsconfig.app.json -run-external-code" />
          <CopyCommand command="metalmark -graph -project ./tsconfig.app.json -run-external-code" />
          <p>Check <code>contentMappers</code> in the inspection report for <code>status: &quot;active&quot;</code> and confirm that <code>mappedFiles</code> includes the components you expect.</p>
          <p>For Vue 3 TypeScript components, opting in also lets Metalmark load the registered <code>@vue/content-mapper</code> package&apos;s parser in the analysis
          process. Metalmark uses the original template to distinguish a handler reference such as <code>@click=&quot;save&quot;</code> from a call such as{" "}
          <code>@click=&quot;save()&quot;</code>. TypeScript resolves the targets. The component file owns template relationships, including <code>RENDERS</code> edges to local Vue
          files, reads of setup bindings and writes through supported <code>v-model</code> bindings. Typed <code>defineProps</code> declarations can connect imported types
          to template consumers in impact reports.</p>
          <p>An active mapper confirms that TypeScript loaded the source. Dependency coverage can still be incomplete. When Metalmark cannot resolve a
          dynamic <code>:is</code> expression on <code>&lt;component&gt;</code> or <code>&lt;Component&gt;</code>, <code>VUE_DYNAMIC_COMPONENT</code> points to the expression or shorthand binding in the
          template. The graph, impact and test reports retain the statically resolved dependencies. Unsupported script languages and template
          preprocessors also produce warnings. For external templates, <code>VUE_UNSUPPORTED_TEMPLATE</code> points to the <code>src</code> attribute. Metalmark does not
          analyse the external template&apos;s contents. Direct edits to mapped files are unsupported. Experiments on native files refuse to compare
          results if mapper execution is disabled or fails for a required source.</p>
        </>
      ),
    },
    {
      id: "mdx-dependencies",
      title: "MDX dependencies",
      content: (
        <>
          <p><code>graph</code> and <code>impact</code> discover <code>.mdx</code> documents below the selected tsconfig directory, including standalone documents. Discovery skips hidden
          paths, dependency and compiler output directories, and symlinks. TypeScript&apos;s <code>include</code> and <code>exclude</code> patterns govern the TypeScript
          program.</p>
          <p>Metalmark parses MDX and analyzes its module declarations, JSX, and embedded expressions. It records resolvable imports, renders, calls, and
          value dependencies with locations in the original document. Markdown prose and fenced examples are ignored. If a runtime import resolves to
          a per-file declaration such as <code>guide.d.mdx.ts</code>, Metalmark also links it to the discovered document with <code>resolution: &quot;mdx-declaration&quot;</code>.
          Invalid documents retain their file node and produce an <code>MDX_PARSE_ERROR</code> diagnostic. Compiler diagnostics come from the original TypeScript
          project. The graph also reports diagnostics on mapped sources reached only through MDX imports.</p>
          <p>The MDX analysis uses static bindings and does not execute content or load repository plugins. Framework-provided components, layouts, and
          routing conventions are outside its scope. The <code>inspect</code>, <code>symbols</code>, and <code>calls</code> commands describe the TypeScript program. Experiments
          include MDX dependencies in graph comparisons. If a transformation removes a tracked dependency originating in MDX, the report includes its
          original locations in <code>affectedMdxReferences</code>. Experiments also compare TypeScript semantic diagnostics on the projected MDX code and report
          them at their original document locations, even when the dependency edges stay the same. Coordinated transformations leave MDX sources
          unchanged.</p>
        </>
      ),
    },
    {
      id: "electron",
      title: "Electron",
      content: (
        <>
          <p>Metalmark traces inter-process communication (IPC) through literal channel names. For example, it connects an <code>ipcRenderer.invoke</code> call to a
          matching <code>ipcMain.handle</code> registration. It also tracks reads of bindings exposed through <code>contextBridge.exposeInMainWorld</code>. See{" "}
          <Link href="#graph">Build the dependency graph</Link> for supported endpoints and bridge access.</p>
        </>
      ),
    },
  ],
} satisfies Chapter;
