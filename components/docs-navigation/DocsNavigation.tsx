"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Topic } from "../documentation/types";
import styles from "./docs-navigation.module.css";

interface DocsNavigationProps {
  chapters: { title: string; topics: Omit<Topic, "content">[] }[];
}

export default function DocsNavigation({ chapters }: DocsNavigationProps) {
  const navigation = useRef<HTMLElement>(null);
  const [active, setActive] = useState(chapters[0].topics[0].id);

  useEffect(() => {
    const sections = chapters.flatMap(({ topics }) =>
      topics.map(({ id }) => document.getElementById(id)!)
    );
    function updateSection() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const threshold = parseFloat(getComputedStyle(sections[0]).scrollMarginTop) + 1;
      const current = atEnd
        ? sections.at(-1)
        : sections.findLast(section => section.getBoundingClientRect().top <= threshold);
      setActive((current ?? sections[0]).id);
    }
    updateSection();
    window.addEventListener("scroll", updateSection);
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [chapters]);

  useEffect(() => {
    const menu = navigation.current;
    const link = menu?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!menu || !link || !link.offsetHeight) return;
    if (link.offsetTop < menu.scrollTop ||
        link.offsetTop + link.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = link.offsetTop - menu.clientHeight / 2;
    }
  }, [active]);

  return (
    <nav ref={navigation} className={styles.navigation} aria-label="Documentation">
      <select
        aria-label="Jump to section"
        value={active}
        onChange={event => { window.location.hash = event.target.value; }}
      >
        {chapters.map(({ title, topics }) => (
          <optgroup key={title} label={title}>
            {topics.map(topic => (
              <option key={topic.id} value={topic.id}>{topic.title}</option>
            ))}
          </optgroup>
        ))}
      </select>
      {chapters.map(({ title, topics }) => (
        <div key={title}>
          <strong>{title}</strong>
          {topics.map(topic => (
            <Link key={topic.id} href={`#${topic.id}`}
              aria-current={active === topic.id ? "location" : undefined}>
              {topic.title}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}
