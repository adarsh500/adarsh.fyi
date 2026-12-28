"use client";
import { useEffect, useState } from "react";
import styles from "./toc.module.scss";

type Heading = { id: string; text: string; nested: boolean };

// Roughly where a heading lands after a jump, just below the sticky nav.
const READING_LINE = 134;

const TableOfContents = () => {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [active, setActive] = useState("");

  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        "[data-post-body] :is(h2, h3, h4)[id]"
      )
    );
    if (!elements.length) return;

    setHeadings(
      elements.map((el) => ({
        id: el.id,
        text: el.textContent ?? "",
        nested: el.tagName !== "H2",
      }))
    );

    const onScroll = () => {
      const { scrollHeight, clientHeight, scrollTop } =
        document.documentElement;
      // The last sections can't scroll up to the reading line, so over the
      // final screen the line moves down to meet them.
      const remaining = scrollHeight - clientHeight - scrollTop;
      const end = Math.min(1, Math.max(0, 1 - remaining / clientHeight));
      const line = READING_LINE + end * (clientHeight - READING_LINE);

      const passed = elements.filter(
        (el) => el.getBoundingClientRect().top < line
      );
      setActive((passed[passed.length - 1] ?? elements[0]).id);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!headings.length) return null;

  return (
    <nav className={styles.toc} aria-label="Table of contents">
      <ul>
        {headings.map(({ id, text, nested }) => (
          <li key={id} className={nested ? styles.nested : undefined}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
            >
              <span>{text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
