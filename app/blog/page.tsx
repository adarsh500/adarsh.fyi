import { allPosts } from "contentlayer/generated";
import { format, parseISO } from "date-fns";
import Link from "next/link";
import ViewCounter from "@components/ViewCounter";
import styles from "./blog.module.scss";

export default function Blog() {
  const posts = [...allPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <main className={`${styles.page} slide-enter-content`}>
      <h1 className="text-5xl font-extrabold text-dark-primary mobile:text-4xl mobile:font-bold">
        Blogs
      </h1>
      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={post.url} className={styles.row}>
              <h2 className="text-xl font-semibold text-dark-primary mobile:text-lg">
                {post.title}
              </h2>
              <time dateTime={post.date} className={styles.meta}>
                {format(parseISO(post.date), "MMM yyyy")}
              </time>
              <p>{post.description}</p>
              <span className={styles.meta}>
                <ViewCounter slug={post.slug} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
