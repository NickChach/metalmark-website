"use client";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import styles from "./features.module.css";

interface Feature {
  label: string;
  icon: ReactNode;
  title: string;
  description: string;
  anchor: string;
  command: string;
  nodes: [string, string, string];
  layout: "branch" | "line";
}

const features: Feature[] = [
  {
    label: "Impact analysis",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="5" r="3" />
        <circle cx="5" cy="19" r="3" />
        <circle cx="19" cy="19" r="3" />
        <path d="M12 8v4M5 16v-4h14v4" />
      </svg>
    ),
    title: "Know what a change could affect",
    description:
      "Before modifying a function, an agent can trace its callers across the codebase. See how a change to formatPrice could affect both the shopping cart and checkout.",
    anchor: "find-affected-symbols-or-files",
    command:
      "npx metalmark -impact -symbol 'function:src/price.ts#formatPrice'",
    nodes: ["formatPrice", "CartTotal", "Checkout"],
    layout: "branch",
  },
  {
    label: "Virtual refactoring",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18" />
      </svg>
    ),
    title: "Test a change before making it",
    description:
      "What would happen if getUser could return null? Metalmark applies the proposed change in memory and asks the TypeScript compiler which errors it would introduce.",
    anchor: "try-a-source-transformation",
    command:
      "npx metalmark -experiment -symbol 'function:src/user.ts#getUser' -return-type 'User | null'",
    nodes: ["getUser", "User", "User | null"],
    layout: "line",
  },
  {
    label: "Test selection",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M8 3h8m-6 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10" />
      </svg>
    ),
    title: "Know which tests to run first",
    description:
      "Trace dependencies from a changed function to the tests that exercise it. Give your agent a starting point for validating its changes before running the full suite.",
    anchor: "prioritise-tests",
    command: "npx metalmark -tests -symbol 'function:src/price.ts#formatPrice'",
    nodes: ["formatPrice", "cart.test.ts", "price.test.ts"],
    layout: "branch",
  },
  {
    label: "Git comparisons",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="6" cy="5" r="3" />
        <circle cx="6" cy="19" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="M6 8v8m12 0v-6q0-5-5-5m3-3-3 3 3 3" />
      </svg>
    ),
    title: "Review the consequences of a change",
    description:
      "Compare Git snapshots to discover which declarations changed and what depends on them. Review the impact of an agent’s work before committing it.",
    anchor: "compare-git-snapshots",
    command: "npx metalmark -diff -base HEAD -head INDEX",
    nodes: ["HEAD", "INDEX", "Impact report"],
    layout: "line",
  },
];

export default function Features() {
  const [active, setActive] = useState(features[0]);
  const branched = active.layout === "branch";
  const positions = branched
    ? [
        [130, 90],
        [370, 45],
        [370, 135],
      ]
    : [
        [85, 90],
        [250, 90],
        [415, 90],
      ];
  return (
    <section id="features" aria-label="Features">
      <div
        className={styles.choices}
        aria-label="Choose a feature"
        role="group"
      >
        {features.map((feature) => (
          <button
            type="button"
            key={feature.anchor}
            aria-pressed={feature === active}
            onClick={() => setActive(feature)}
          >
            {feature.icon}
            {feature.label}
          </button>
        ))}
      </div>
      <article className={styles.example} aria-live="polite">
        <div>
          <h2>{active.title}</h2>
          <p>{active.description}</p>
          <Link
            className={styles.docs}
            href={`/docs#${active.anchor}`}
          >
            Read the docs
          </Link>
        </div>
        <div className={styles.diagram}>
          <code className={styles.command}>{active.command}</code>
          <div className={styles.result}>
            <svg
              viewBox="0 0 500 180"
              role="img"
              aria-label={`Example: ${active.nodes[0]} to ${active.nodes[1]} ${branched ? "and" : "to"} ${active.nodes[2]}`}
            >
              <path
                d={
                  branched ? "M130 90H250V45H370M250 90V135H370" : "M85 90H415"
                }
                stroke="var(--light-blue)"
                fill="none"
                strokeWidth="2"
              />
              {active.nodes.map((name, index) => {
                const [x, y] = positions[index];
                return (
                  <g key={name} transform={`translate(${x} ${y})`}>
                    <rect
                      x="-68"
                      y="-20"
                      width="136"
                      height="40"
                      rx="5"
                      fill="var(--black)"
                      stroke={
                        index === 0 ? "var(--orange)" : "var(--light-blue)"
                      }
                    />
                    <text textAnchor="middle" y="5">
                      {name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </article>
    </section>
  );
}
