"use client";
import clsx from "clsx";
import { useState } from "react";
import styles from "./rerenders.module.scss";

const BOXES = ["page", "sidebar", "checkbox", "filters", "table"] as const;
type Box = typeof BOXES[number];

const FIRST_RENDER: Record<Box, number> = {
  page: 1,
  sidebar: 1,
  checkbox: 1,
  filters: 1,
  table: 1,
};

// A small model of the page in the post: with the state at the top, one
// checkbox re-renders everything. With it localised, only the checkbox does.
const Rerenders = () => {
  const [checked, setChecked] = useState(false);
  const [localised, setLocalised] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [renders, setRenders] = useState(FIRST_RENDER);

  const rerenders = (box: Box) => !localised || box === "checkbox";

  const toggle = () => {
    setChecked(!checked);
    setClicks(clicks + 1);
    setRenders((prev) => {
      const next = { ...prev };
      BOXES.filter(rerenders).forEach((box) => (next[box] += 1));
      return next;
    });
  };

  const moveState = () => {
    setLocalised(!localised);
    setClicks(0);
    setRenders(FIRST_RENDER);
  };

  // Alternating two identical animations restarts the flash on every click.
  const box = (name: Box) =>
    clsx(
      styles.box,
      styles[name],
      clicks > 0 &&
        rerenders(name) &&
        (clicks % 2 ? styles.flash : styles.flashAgain)
    );

  let summary = "The numbers count renders.";
  if (clicks > 0) {
    summary = localised
      ? "1 re-render. Only the checkbox."
      : "5 re-renders. For one checkbox.";
  }

  return (
    <figure className={styles.figure}>
      <div className={styles.grid}>
        <div className={box("page")}>
          Page <span>{renders.page}</span>
        </div>
        <div className={box("sidebar")}>
          Sidebar <span>{renders.sidebar}</span>
        </div>
        <div className={box("checkbox")}>
          <label>
            <input type="checkbox" checked={checked} onChange={toggle} />
            Click it
          </label>
          <span>{renders.checkbox}</span>
        </div>
        <div className={box("filters")}>
          Filters <span>{renders.filters}</span>
        </div>
        <div className={box("table")}>
          Table <span>{renders.table}</span>
        </div>
      </div>
      <figcaption>
        <span aria-live="polite">{summary}</span>
        <button type="button" onClick={moveState}>
          {localised ? "Move the state back up" : "Localise the state"}
        </button>
      </figcaption>
    </figure>
  );
};

export default Rerenders;
