"use client";
import { useRef, useState, useEffect } from "react";
import styles from "./copy-command.module.css";

interface CopyCommandProps {
  command: string;
}

export default function CopyCommand({ command }: CopyCommandProps) {
  const [status, setStatus] = useState("");
  const timer = useRef<number | undefined>(undefined);
  const code = useRef<HTMLElement>(null);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  async function copy() {
    let message = "Command copied";
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      const selection = window.getSelection();
      if (selection && code.current) {
        selection.selectAllChildren(code.current);
        if (document.execCommand("copy")) selection.removeAllRanges();
        else message = "Command selected. Press Ctrl+C to copy.";
      } else message = "Select the command and copy it manually.";
    }
    window.clearTimeout(timer.current);
    setStatus(message);
    timer.current = window.setTimeout(() => setStatus(""), 2400);
  }
  return (
    <>
      <button
        className={styles.copy}
        type="button"
        title="Copy command"
        aria-label={`Copy command: ${command}`}
        onClick={copy}
      >
        <code ref={code}>{command}</code>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M15 5V4q0-2-2-2H5Q3 2 3 4v9q0 2 2 2h1" />
        </svg>
      </button>
      <span className={styles.status} role="status">
        {status}
      </span>
    </>
  );
}
