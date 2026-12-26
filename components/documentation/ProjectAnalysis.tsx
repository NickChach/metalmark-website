import Link from "next/link";
import CopyCommand from "@/components/copy-command/CopyCommand";
import type { Chapter } from "./types";

export const projectAnalysis = {
  title: "Project analysis",
  topics: [
    {
      id: "cli-reference",
      title: "CLI conventions",
      content: (
        <>
          <p>The examples below use <code>metalmark</code> for the installed executable. With npx, replace it with <code>npx metalmark@preview</code>.</p>
          <p>Commands use <code>./tsconfig.json</code> in the directory where you run Metalmark. Use <code>-project</code> for another config, for example{" "}
          <code>metalmark -inspect -project ./desktop/tsconfig.json</code>. All commands and options accept a single dash. Bare commands and double-dash options
          such as <code>metalmark inspect --project ./tsconfig.json</code> still work. Use <code>metalmark -impact -help</code> for command help.</p>
        </>
      ),
    },
    {
      id: "inspect",
      title: "Inspect a project",
      content: (
        <>
          <CopyCommand command="metalmark -inspect" />
          <p>The command emits JSON with the configuration files TypeScript used, the root files selected by the configuration, and the local source
          files loaded into the compiler program. Paths in those lists are relative to the selected config&apos;s directory. The source file list excludes
          TypeScript&apos;s standard libraries and external dependency files. The report lists direct project references. Pass a referenced project&apos;s
          config to <code>inspect</code> to inspect it individually. Project commands report a TypeScript error when a source file listed in the configuration is
          missing.</p>
          <p>Project reports include a <code>diagnostics</code> array when TypeScript, a content mapper or Metalmark reports errors or warnings. Each diagnostic has
          a <code>code</code>, <code>severity</code>, and <code>message</code>, with a config-relative <code>file</code> and one-based <code>line</code> and <code>column</code> when available. Diagnostics cover the
          configured compiler program, including loaded declarations when the compiler checks them under settings such as <code>skipLibCheck</code>. The CLI can
          return a partial report with exit status 0, so automated consumers should check <code>diagnostics</code> on every report. A solution-only config
          reports a <code>SOLUTION_CONFIG</code> warning with its direct references. Pass one of those projects&apos; configs to analyze its sources. If an impact
          target is unknown and diagnostics are available, the CLI returns them in JSON alongside an <code>UNKNOWN_SYMBOL_ID</code> error and exits with
          status 1.</p>
        </>
      ),
    },
    {
      id: "symbols",
      title: "List symbols",
      content: (
        <>
          <CopyCommand command="metalmark -symbols" />
          <p>The JSON report lists top-level functions, variables, classes, interfaces, type aliases, and enums from the same local source files as{" "}
          <code>inspect</code>. Anonymous default function and class declarations use the name <code>default</code>, with their location pointing to the <code>default</code> keyword.
          Each enum member has an entry with a qualified name such as <code>Mode.Fast</code>. Named methods of top-level classes, interfaces, named object type
          aliases, and object literals assigned to top-level variables have their own entries. <code>Service#run</code> is an instance method, <code>Service.run</code> is
          static, and <code>commands.run</code> is an object literal method. Method names can be identifiers, private names, or string or numeric literals,
          including computed names such as <code>[-1]</code>. Property nodes cover named class fields and accessors, constructor parameter properties such as{" "}
          <code>constructor(public count: number)</code>, interface properties, properties of named object type aliases, and properties declared in an object
          literal assigned to a top-level variable. A getter and setter for the same key share a property node. Instance and type properties use names
          such as <code>Cart#total</code>. Static fields and object literal properties use names such as <code>Cart.total</code> and <code>state.total</code>. Public member keys
          beginning with <code>#</code> or <code>&quot;</code> are quoted in qualified names, such as <code>Cart#&quot;#total&quot;</code>. Each variable binding has its own entry, including names
          introduced by destructuring. A variable initialized with an arrow function appears as a variable.</p>
          <h3>Symbol identifiers</h3>
          <p>Each symbol has a config-relative file path and an ID based on its kind, file, and name. The one-based line and column point to the declared
          name. For overloaded functions and methods, the location points to the implementation when available and to the first declaration otherwise.
          When separate scopes in a mapped document declare the same kind and name, later scopes receive a numeric suffix. For example, a Vue script
          and its setup block can both declare <code>measure</code>, with IDs <code>function:Card.vue#measure</code> and <code>function:Card.vue#measure#2</code>. Overloads in the
          same scope share one ID. Within the ID, <code>%</code> and <code>#</code> in file paths and symbol names are encoded as <code>%25</code> and <code>%23</code>. Use the reported ID when
          running <code>impact</code>. IDs follow the source paths selected by the compiler. If it loads both a symlink path and its physical target as separate
          source files, each receives its own IDs. Select both sets of affected IDs when tracing a physical-file edit.</p>
          <h3>Inferred types and parameter signatures</h3>
          <p>The <code>symbols</code> and <code>graph</code> reports include an <code>inferredType</code> string for unannotated variable bindings, class fields, object literal
          properties, and functions or methods with inferred returns. TypeScript formats the type in the declaration&apos;s scope. For example,{" "}
          <code>let amount = 5</code> reports <code>&quot;inferredType&quot;: &quot;number&quot;</code>. A function or method reports its callable type, including the return type.</p>
          <p>Both reports include <code>parameterSignatures</code> for callable declarations in the selected project&apos;s source files. This covers functions, arrows,
          callbacks, methods, constructors, accessors, and callable type declarations. Each overload and its implementation has its own entry. Entries
          identify the source location and include <code>ownerIds</code> when an indexed symbol contains the declaration. Each parameter lists its source name or
          binding pattern, its compiler-resolved <code>type</code>, and whether it uses <code>?</code>, a rest parameter, or a default value. The type is <code>null</code> when the
          compiler cannot resolve it or when printing it would expose names generated by a content mapper.</p>
        </>
      ),
    },
    {
      id: "resolve-calls",
      title: "Resolve calls",
      content: (
        <>
          <CopyCommand command="metalmark -calls" />
          <p>The JSON report has one entry per caller and resolved call, construction, or tagged template site. Each entry contains <code>callerId</code> and{" "}
          <code>calleeId</code>, the config-relative <code>file</code>, and the one-based <code>line</code> and <code>column</code> where the expression starts. A caller ID identifies an indexed
          symbol, an Electron IPC handler or bridge, or an enclosing file such as <code>file:src/main.tsx</code>. TypeScript resolves local names, imports,
          namespace imports such as <code>pricing.quote()</code>, and re-exports to their original declarations. Static member calls on{" "}
          <code>await import(&quot;./pricing&quot;)</code> or on a <code>const</code> initialized with that expression resolve when the member matches an export of the literal
          module.</p>
          <h3>Call resolution</h3>
          <p>The callee can be a named top-level function, a top-level variable binding, an indexed callable property, or an indexed method in the
          selected project&apos;s local files. A <code>new</code> expression can also resolve to an indexed class. Calls through mutable variables point to the
          binding. The resolver uses the selected signature for function overloads declared across files.</p>
          <p>The resolver visits bodies and parameter initializers of top-level functions and indexed methods. It attributes calls in constructor bodies
          and defaults, static blocks, class member keys, decorators, and superclass expressions to the class. Calls in field initializers and
          constructor parameter property defaults belong to the class and the indexed field. This includes the bodies and parameter defaults of
          functions assigned directly to indexed class fields. Calls in accessor bodies belong to the indexed property and also to the class for class
          accessors. Calls in enum member initializers belong to both the member and the enum.</p>
          <p>The resolver also visits top-level variable initializers, including the bodies and parameter defaults of directly assigned arrow and
          function expressions. Calls in directly default-exported arrows and function expressions belong to the file. Calls in indexed object-literal
          methods, accessors, and property initializers belong to both the member and its variable. This includes the bodies and parameter defaults of
          functions assigned directly to those properties.</p>
          <p>A call in a shared destructuring initializer belongs to each binding. Calls in a binding&apos;s computed key or default belong to the bindings it
          supplies. The resolver visits computed object method names and nested class superclass expressions evaluated in those scopes.</p>
          <p>Calls inside inline arrow functions and function expressions passed directly to calls or constructors belong to the enclosing indexed
          symbol. These edges describe static call sites inside callback bodies. The resolver also visits immediately invoked function expressions and
          arrows. When a function directly returns an object literal, calls inside its methods, accessors, and function-valued properties belong to
          the enclosing indexed symbol. These edges can represent calls that happen when a consumer uses the returned object. Calls inside nested
          function declarations and local variables that directly hold functions belong to the enclosing indexed symbol. Calls outside indexed
          declarations belong to the file, including calls inside supported callbacks at startup and in test files. Stored callbacks in other object
          literals and nested class bodies remain outside the call analysis.</p>
          <h3>Method resolution and limitations</h3>
          <p>Method calls resolve to the method or method signature identified by TypeScript, including inherited methods, calls through <code>this</code> and{" "}
          <code>super</code>, and calls through mapped types such as <code>Pick</code> when the property retains one indexed declaration. The resolver skips ambiguous
          receiver types, dynamic method keys, parameters, local variable bindings, and external or unresolved targets. Runtime overrides are outside
          this analysis.</p>
          <h3>Unresolved calls</h3>
          <p>Add <code>-include-unresolved</code> to <code>calls</code> to list invocation sites without a recorded local call edge. Each entry in <code>unresolvedCalls</code> contains a
          file, line, column, and reason. <code>unsupported-scope</code> identifies sites the call resolver skipped. <code>no-local-target</code> identifies sites it
          visited without linking to an indexed target, including external calls and calls with dynamic targets. The inventory covers invocation
          syntax in the compiler program and excludes the <code>import()</code> expression itself. The graph records literal dynamic imports.</p>
        </>
      ),
    },
    {
      id: "graph",
      title: "Dependency graph",
      content: (
        <>
          <CopyCommand command="metalmark -graph" />
          <p>The JSON report contains <code>configPath</code>, <code>sourceFiles</code>, <code>nodes</code>, <code>edges</code>, and <code>parameterSignatures</code>. Every symbol from the <code>symbols</code> report
          appears as a node, including symbols with no edges.</p>
          <p>Each edge points from the dependent node (<code>from</code>) to the dependency (<code>to</code>). References of the same kind between the same pair share one
          edge, with all source locations in its <code>evidence</code> array. An edge can point from a node to itself. Nodes are sorted by ID, edges by <code>from</code>,{" "}
          <code>kind</code>, and <code>to</code>, and evidence by file, line, and column.</p>
          <p>Static literal keys retain their identity through parentheses and type-only syntax such as <code>[&quot;count&quot; as const]</code>. This applies to computed
          declarations and accesses. An expression such as <code>[key as &quot;count&quot;]</code> still uses a runtime key and remains outside this analysis.</p>
          <p>See <Link href="#mdx-dependencies">MDX dependencies</Link> for document discovery and <Link href="#vue">Vue</Link> for template analysis.</p>
        </>
      ),
    },
    {
      id: "inspect-unresolved-relationships",
      title: "Unresolved relationships",
      content: (
        <>
          <CopyCommand command="metalmark -graph -include-unresolved" />
          <p>This adds an <code>unresolved</code> array in file, line and column order. For example, a computed import inside a function can produce
          the following report excerpt.</p>
          <pre><code>{"{\n  \"unresolved\": [\n    {\n      \"kind\": \"IMPORTS\",\n      \"file\": \"src/load.ts\",\n      \"line\": 2,\n      \"column\": 10,\n      \"from\": \"function:src/load.ts#load\",\n      \"reason\": \"computed-specifier\",\n      \"importKind\": \"dynamic\"\n    }\n  ]\n}"}</code></pre>
          <p>Locations are one-based. <code>from</code> identifies an enclosing indexed declaration when available. Import records include{" "}
          <code>importKind</code> and the literal <code>specifier</code> when known. Literal locations point to the quoted specifier. Computed sites
          and calls point to the expression. Unresolved graph calls include exclusive <code>endLine</code> and <code>endColumn</code> coordinates
          so a chain such as <code>f()()</code> has two distinct source ranges. Columns count UTF-16 code units.</p>
          <p>Inline types such as <code>import(&quot;pkg&quot;).T</code> and <code>typeof import(&quot;./module&quot;)</code> report missing modules with{" "}
          <code>importKind: &quot;type-only&quot;</code>. They retain the existing type relationships without adding file import edges.
          In supported Vue templates, <code>import()</code> follows the same literal and computed rules as in scripts.</p>
          <ul>
            <li><code>computed-specifier</code> covers nonliteral <code>import()</code> and recognised CommonJS loaders. No destination is inferred.</li>
            <li><code>unresolved-module</code> means module lookup supplied no target. <code>relative-path</code> retains a relative literal as a
            source reference even when TypeScript cannot resolve it. Ordinary imports retain their <code>IMPORTS</code> edge. The path may refer to a bundler asset or a missing file.</li>
            <li><code>unknown-package</code> means an external resolution supplied no usable package identity. Resolved packages and explicit
            Node built-ins with known identities stay in the graph.</li>
            <li><code>CALLS</code> uses the same <code>no-local-target</code> and <code>unsupported-scope</code> reasons as <code>-calls</code>. External calls and callbacks can
            be valid. A recognised loader is handled once as an import. A shadowed function named <code>require</code> is an ordinary call.</li>
          </ul>
          <p>The option adds analysis and output cost. Read compiler diagnostics and framework warnings alongside these records.
          An empty array does not establish that every runtime dependency was discovered.</p>
        </>
      ),
    },
    {
      id: "relationship-kinds",
      title: "Relationship kinds",
      content: (
        <>
          <div tabIndex={0} role="region" aria-label="Relationship kinds reference">
            <table>
              <thead>
                <tr>
                  <th>Kind</th>
                  <th>What the dependent does</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>CALLS</code></td>
                  <td>Invokes a function, constructs a class or uses a tagged template.</td>
                </tr>
                <tr>
                  <td><code>IMPORTS</code></td>
                  <td>Imports or re-exports a module.</td>
                </tr>
                <tr>
                  <td><code>IPC</code></td>
                  <td>Communicates over an Electron channel.</td>
                </tr>
                <tr>
                  <td><code>REFERENCES</code></td>
                  <td>Uses a function or method as a value.</td>
                </tr>
                <tr>
                  <td><code>RENDERS</code></td>
                  <td>Renders a component in JSX, TSX or a Vue template.</td>
                </tr>
                <tr>
                  <td><code>READS</code>, <code>WRITES</code></td>
                  <td>Reads or changes a binding or property.</td>
                </tr>
                <tr>
                  <td><code>TYPE_DEPENDS_ON</code></td>
                  <td>Uses a type explicitly or through inference.</td>
                </tr>
                <tr>
                  <td><code>EXTENDS</code>, <code>IMPLEMENTS</code></td>
                  <td>Extends a base class or interface, or implements an interface.</td>
                </tr>
                <tr>
                  <td><code>TESTS</code></td>
                  <td>Invokes or constructs a declaration from a recognised test.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>Expand a group for the resolution rules and limitations.</p>
          <details>
            <summary>Calls and imports</summary>
            <ul>
              <li><code>CALLS</code> has the same coverage as the <code>calls</code> command.</li>
              <li><code>IMPORTS</code> links files to local files and external packages through static ES imports and re-exports, literal <code>import()</code> expressions,
              literal calls to the CommonJS <code>require()</code> loader, and TypeScript import-equals declarations such as <code>import dep = require(&quot;./dep&quot;)</code>.
              Parentheses and type-only syntax around a literal preserve its specifier. Import evidence records the specifier and its kind, which can be{" "}
              <code>runtime</code>, <code>type-only</code>, <code>side-effect</code>, <code>dynamic</code>, or <code>require</code>. The classification describes the source syntax. Imports with both value
              and type bindings count as runtime. Package subpaths such as <code>next/font/google</code> group under the package node <code>package:next</code>. Imports
              through a path mapping to the same installed package share that package&apos;s node. TypeScript resolves local aliases to file nodes such as{" "}
              <code>file:app/layout.tsx</code>. Unresolved literal relative paths such as <code>./globals.css</code> are recorded as references with{" "}
              <code>resolution: &quot;relative-path&quot;</code>, which identifies the path in the source without checking whether it exists. Package nodes cover resolved
              external imports and explicit <code>node:</code> specifiers recognized by the Node.js runtime running Metalmark. Built-in nodes keep the full
              specifier, such as <code>package:node:fs/promises</code>, and their evidence uses <code>resolution: &quot;node-builtin&quot;</code>. Computed module specifiers appear
              only in optional unresolved evidence. A shadowed <code>require</code> binding is analysed as an ordinary call.</li>
            </ul>
          </details>
          <details>
            <summary>Electron IPC and context bridges</summary>
            <ul>
              <li><code>IPC</code> links Electron endpoints through literal channel nodes. An <code>ipcRenderer.invoke</code> call depends on an <code>ipc-channel:invoke:&lt;name&gt;</code> node,
              which links to the matching <code>ipcMain.handle</code> or <code>handleOnce</code> registration. Each registration has its own <code>ipc-handler</code> node. Dependencies
              inside its callback belong to that handler. A callback passed by a static member access links to its indexed method or callable property
              when TypeScript resolves it unambiguously. Registrations through a constant wrapper that forwards the channel also retain the dependencies
              in the shared wrapper. Renderer <code>send</code> with main-process <code>on</code> or <code>once</code> uses <code>ipc-channel:send:&lt;name&gt;</code>. Renderer subscriptions to{" "}
              <code>WebContents.send</code> use <code>ipc-channel:event:&lt;name&gt;</code>. Event endpoints in test files use <code>ipc-channel:test:event:&lt;name&gt;</code> so simulated
              publications stay separate from production events. Metalmark recognizes test directories, common test filename suffixes, and imports from
              supported test runners. Evidence records the channel literal and endpoint role.</li>
              <li><code>contextBridge.exposeInMainWorld</code> produces an <code>ipc-bridge:&lt;name&gt;</code> node with edges to the exposed binding and its indexed object members.
              Tracked dependencies inside an inline object are also attributed to its exposure&apos;s bridge. Static reads of the corresponding <code>window</code> or{" "}
              <code>globalThis</code> property depend on that bridge, including reads through destructuring. Write-only accesses are skipped. A read of an
              application-declared <code>Window</code> property can retain a bridge node after its exposure is removed or renamed. Channel and bridge nodes can
              have endpoints on only one side when the corresponding code is absent from the analyzed sources.</li>
            </ul>
          </details>
          <details>
            <summary>Function references and component rendering</summary>
            <ul>
              <li><code>REFERENCES</code> links a symbol to a named function in the selected project when it takes the function as a value. This includes initializers,
              parameter and destructuring defaults, <code>??</code> and <code>||</code> expressions, the right operand of <code>&amp;&amp;</code>, assignments, arguments, returns, object
              properties, JSX props, and destructuring statically named exports from a module namespace. A default in a top-level destructuring
              declaration belongs to the bindings it supplies. Imported names resolve to their declarations. At file scope, standalone expressions can
              produce a reference from the file node. References also include indexed methods passed or stored as values, such as{" "}
              <code>items.map(Formatter.pad)</code>. Direct invocations use <code>CALLS</code>.</li>
              <li><code>RENDERS</code> links statically resolved Vue template tags to their local component files. An unused import contributes no render. In TSX and
              JSX, it links component tags to local top-level functions, classes, and variable bindings. JSX files use the project&apos;s <code>allowJs</code> setting.
              Tags inside nested callbacks and class methods belong to the enclosing top-level symbol. Tags in a destructuring default belong to the
              bindings it supplies. Tags outside indexed declarations belong to the file, including those in top-level control flow and default export
              expressions. Named and default imports, re-exports, and namespace-qualified tags resolve to their declarations. Intrinsic tags, fragments,
              unresolved tags, and components outside the selected project&apos;s local files are skipped. Evidence points to the start of each opening or
              self-closing tag name.</li>
            </ul>
          </details>
          <details>
            <summary>Reads and writes</summary>
            <ul>
              <li><code>READS</code> and <code>WRITES</code> link a symbol to variable bindings and indexed property declarations it uses. Accesses in indexed class methods,
              field initializers, and parameter property defaults belong to both the member and its class. Accesses in enum member and indexed
              object-literal property initializers belong to both the member and its enclosing enum or variable. Object binding patterns and
              destructuring assignments with <code>=</code> record reads for statically named source properties. In <code>cart.total = 10</code>, the access reads the <code>cart</code>
              binding and writes the <code>total</code> property. Compound assignments and increments both read and write their target. Two accesses that
              TypeScript resolves to the same property declaration share one graph node. A property target requires a static key and an unambiguous
              declaration in the selected project. Reading an enum member by a static key records <code>READS</code> edges to the member and its enum. An implicit
              numeric enum member has a <code>READS</code> edge to the preceding member in its declaration, with evidence at the implicit member&apos;s name. Accessing
              a static member through a class name, such as <code>Pricing.base()</code>, records a <code>READS</code> edge to the class. An <code>instanceof</code> check also records a{" "}
              <code>READS</code> edge to the local class it checks against.</li>
            </ul>
          </details>
          <details>
            <summary>Type dependencies and inheritance</summary>
            <ul>
              <li><code>TYPE_DEPENDS_ON</code> captures explicit type references to local top-level classes, interfaces, type aliases, and enums. A reference such as{" "}
              <code>Mode.Fast</code> points to both the member and its enum. References in annotations and type arguments, including those in nested callbacks,
              belong to the enclosing top-level symbol. References within an indexed method or property also belong to that member. A destructured
              variable declaration attributes its explicit references to each of its bindings. Explicit type references outside indexed declarations,
              including global augmentations and inline test annotations, belong to the file. This edge kind also captures local types inferred for
              individual variable bindings, properties, and unannotated returns from indexed functions, class methods, and variables initialized with
              inline functions. The analyzer follows union and intersection members, type arguments, properties of anonymous object types, and parameter
              and return types in anonymous call and construct signatures. Evidence for inferred relationships points to the declaration name. Indexed
              access types such as <code>Options[&quot;retries&quot;]</code> also link to the indexed member when a string or numeric key resolves to one declaration. A call
              to an indexed generic function or method can also depend on a member selected by a type such as <code>WorkerMethods[M]</code> in the signature.
              Evidence points to the explicit type argument or to the call argument that selected the key.</li>
              <li><code>EXTENDS</code> records direct named bases of top-level classes and interfaces. <code>IMPLEMENTS</code> records direct named types in top-level class
              declarations. Both resolve targets in the selected project&apos;s local files. A clause such as <code>extends Base&lt;Options&gt;</code> produces an <code>EXTENDS</code>
              edge to <code>Base</code> and a <code>TYPE_DEPENDS_ON</code> edge to <code>Options</code>.</li>
            </ul>
            <p>TypeScript resolves named imports, namespace imports, and re-exports for these relationships. <code>TYPE_DEPENDS_ON</code> also includes type queries
            such as <code>typeof Mode</code> and inline references such as <code>import(&quot;…&quot;).Type</code> and <code>typeof import(&quot;…&quot;).Base</code>. Type queries also link to local value
            declarations, including top-level functions and variables and indexed members. For example, <code>typeof settings.retries</code> records dependencies
            on both the <code>settings</code> binding and the <code>retries</code> property.</p>
          </details>
          <details>
            <summary>Test coverage and supported runners</summary>
            <ul>
              <li><code>TESTS</code> links a test file to local functions, callable variables, methods, and classes invoked or constructed in inline <code>test</code> or <code>it</code>
              callbacks. Metalmark recognizes named and namespace imports from <code>vitest</code>, <code>node:test</code>, and <code>@playwright/test</code>, the default import from{" "}
              <code>node:test</code>, inline suites (<code>describe</code> or <code>test.describe</code> in Node and Playwright), and <code>.only</code>. Coverage includes tagged templates and
              immediately invoked function expressions and arrows. All three runners support inline callbacks passed to calls or constructors in a test,
              such as <code>expect(() =&gt; run()).toThrow()</code>. Vitest supports parameterised tests and suites using <code>.each</code> and <code>.for</code>, including tagged tables,
              and the modifiers <code>.concurrent</code>, <code>.sequential</code> and <code>.fails</code>. One table call site produces one location regardless of row count. Playwright
              also includes local function declarations and function-valued variable initializers inside the test body. Metalmark excludes <code>.skip</code>
              registrations and inline <code>&#123; skip: true &#125;</code> options in Vitest and Node, including nonempty string reasons in Node. When the skip setting is
              dynamic or could be overridden by a later spread, the test remains eligible. Global registrations, hooks and named registration callbacks
              are outside this analysis.</li>
            </ul>
          </details>
        </>
      ),
    },
    {
      id: "detect-circular-dependencies",
      title: "Circular dependencies",
      content: (
        <>
          <CopyCommand command="metalmark -cycles" />
          <p>Each entry in <code>cycles</code> lists the member IDs of one strongly connected component and the relationship kinds internal to it. Self-dependencies
          appear as one-member components.</p>
        </>
      ),
    },
  ],
} satisfies Chapter;
