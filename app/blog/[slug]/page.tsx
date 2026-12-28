import BlurImage from '@components/BlurImage';
import Rerenders from '@components/Rerenders';
import Slivers from '@components/Slivers';
import TableOfContents from '@components/TableOfContents';
import ViewCounter from '@components/ViewCounter';
import {allPosts} from 'contentlayer/generated';
import {format, parseISO} from 'date-fns';
import {Metadata} from 'next';
import {useMDXComponent} from 'next-contentlayer/hooks';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {ComponentPropsWithoutRef} from 'react';
import styles from '../blog.module.scss';

export const dynamic = 'force-static';

// The post title is the page's h1, so headings inside a post move down a level.
const mdxComponents = {
  h1: (props: ComponentPropsWithoutRef<'h2'>) => <h2 {...props} />,
  h2: (props: ComponentPropsWithoutRef<'h3'>) => <h3 {...props} />,
  h3: (props: ComponentPropsWithoutRef<'h4'>) => <h4 {...props} />,
  Image: BlurImage,
  Rerenders,
  Slivers,
};

const PostBody = ({code}: {code: string}) => {
  const MDXContent = useMDXComponent(code);

  return <MDXContent components={mdxComponents} />;
};

const PostLayout = ({params}: any) => {
  const post = allPosts.find((post) => post.slug === params.slug);

  if (!post) {
    return notFound();
  }

  return (
    <main className={styles.page}>
      <TableOfContents />
      <Link href="/blog" className={styles.back}>
        Blogs
      </Link>
      <article>
        <header className={styles.header}>
          <h1 className="text-balance text-3xl font-bold text-dark-primary mobile:text-2xl">
            {post.title}
          </h1>
          <div className={styles.meta}>
            <time dateTime={post.date}>
              {format(parseISO(post.date), 'MMM yyyy')}
            </time>
            <ViewCounter slug={params.slug} increment />
          </div>
        </header>
        <div className={styles.prose} data-post-body>
          <PostBody code={post.body.code} />
        </div>
      </article>
    </main>
  );
};

export default PostLayout;

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: any): Promise<Metadata | undefined> {
  const post = allPosts.find((post) => post.slug === params.slug);
  if (!post) {
    return;
  }

  const {title, description} = post;

  return {
    title,
    description,
  };
}
