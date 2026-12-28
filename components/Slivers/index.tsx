"use client";
import Image from "next/image";
import { useState } from "react";
import styles from "./slivers.module.scss";

type Props = { photos: { src: string; alt: string }[] };

const Slivers = ({ photos }: Props) => {
  const [open, setOpen] = useState(0);

  return (
    <figure className={styles.figure}>
      <div className={styles.strip}>
        {photos.map(({ src, alt }, i) => (
          <button
            key={src}
            type="button"
            aria-label={alt}
            aria-pressed={open === i}
            onClick={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            onMouseEnter={() => setOpen(i)}
          >
            <Image src={src} alt="" fill sizes="540px" />
          </button>
        ))}
      </div>
      <figcaption>{photos[open]?.alt}</figcaption>
    </figure>
  );
};

export default Slivers;
