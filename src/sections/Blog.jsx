import { useEffect } from "react";
import { motion } from "motion/react";
import MarkdownBody from "../blog/MarkdownBody";
import PostActions from "../blog/PostActions";
import { formatPostDate, getPost, posts } from "../blog/posts";
import { absoluteUrl, pageUrl, usePageMeta } from "../blog/usePageMeta";

const fade = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const Blog = ({ route }) => {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (route.view === "post" && route.anchor) {
        const target = document.getElementById(route.anchor);
        if (target) {
          target.scrollIntoView();
          return;
        }
      }
      window.scrollTo(0, 0);
    });
    return () => cancelAnimationFrame(frame);
  }, [route.view, route.slug, route.anchor]);

  if (route.view === "post") {
    const post = getPost(route.slug);
    if (!post) return <Missing slug={route.slug} />;
    return <Article post={post} />;
  }

  return <BlogList />;
};

const BlogList = () => {
  usePageMeta({
    title: "Blog · Puneeth Varma",
    description:
      "Notes from Puneeth Varma on React and React Native, starting with Google Maps location features for Swiftlyy HRMS.",
    url: pageUrl("#/blog"),
    image: absoluteUrl(posts[0].cover),
  });

  return (
    <motion.section
      className="c-space pt-28 pb-20"
      variants={fade}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.45 }}
    >
      <a href="#home" className="blog-back">
        ← Back to home
      </a>
      <h1 className="text-heading mt-6">Blog</h1>
      <p className="subtext mt-3 max-w-2xl">
        Notes from shipping React and React Native products, including the
        Swiftlyy HRMS mobile app and the web admin.
      </p>
      <div className="mt-10 bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      <ul className="mt-10 flex flex-col gap-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <a
              href={`#/blog/${post.slug}`}
              className="group grid gap-6 rounded-2xl bg-gradient-to-b from-storm to-indigo p-4 transition duration-200 hover:-translate-y-1 sm:p-6 md:grid-cols-[minmax(0,1fr)_220px] md:items-center"
            >
              <div>
                <p className="text-sm text-sand">
                  {formatPostDate(post.date)} · {post.minutes} min read
                </p>
                <h2 className="mt-2 text-2xl text-white md:text-3xl">
                  {post.title}
                </h2>
                <p className="subtext mt-3">{post.description}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 inline-flex items-center gap-2 text-white">
                  Read post
                  <img
                    src={`${import.meta.env.BASE_URL}assets/arrow-right.svg`}
                    className="w-5"
                    alt=""
                  />
                </p>
              </div>
              <img
                src={post.cover}
                alt=""
                width={720}
                height={1280}
                className="mx-auto h-72 w-auto max-w-full rounded-xl border border-white/10 object-contain object-top md:h-80"
              />
            </a>
          </li>
        ))}
      </ul>
    </motion.section>
  );
};

const Article = ({ post }) => {
  usePageMeta({
    title: `${post.title} · Puneeth Varma`,
    description: post.description,
    url: pageUrl(`#/blog/${post.slug}`),
    image: absoluteUrl(post.cover),
    type: "article",
    published: post.date,
  });

  return (
    <motion.article
      className="c-space pt-28 pb-20"
      variants={fade}
      initial="hidden"
      animate="visible"
      transition={{ duration: 0.45 }}
    >
      <div className="mx-auto w-full min-w-0 max-w-3xl">
        <div className="flex flex-wrap gap-x-4 gap-y-2">
          <a href="#home" className="blog-back">
            ← Back to home
          </a>
          <a href="#/blog" className="blog-back">
            All posts
          </a>
        </div>
        <header className="mt-6">
          <p className="text-sm text-sand">
            {formatPostDate(post.date)} · {post.minutes} min read · Puneeth
            Varma
          </p>
          <h1 className="mt-3 text-3xl font-bold text-white md:text-5xl text-balance">
            {post.title}
          </h1>
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/15 px-3 py-1 text-sm text-neutral-300"
              >
                {tag}
              </li>
            ))}
          </ul>
          <PostActions markdown={post.markdown} slug={post.slug} />
        </header>
        <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-storm to-indigo">
          <img
            src={post.cover}
            alt={post.coverAlt}
            width={720}
            height={1280}
            className="mx-auto max-h-[70vh] w-auto"
          />
        </figure>
        <div className="blog-prose mt-10">
          <MarkdownBody source={post.markdown} slug={post.slug} />
        </div>
      </div>
    </motion.article>
  );
};

const Missing = ({ slug }) => {
  usePageMeta({
    title: "Post not found · Puneeth Varma",
    description: "That blog post is not on this site.",
    url: pageUrl(`#/blog/${slug}`),
  });

  return (
    <section className="c-space pt-28 pb-20">
      <a href="#/blog" className="blog-back">
        ← All posts
      </a>
      <h1 className="text-heading mt-6">Post not found</h1>
      <p className="subtext mt-3 max-w-xl">
        Nothing is published at this address. The blog list has the posts that
        are live.
      </p>
    </section>
  );
};

export default Blog;
