import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import { Marked } from "marked";
import { markedHighlight } from "marked-highlight";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import typescript from "highlight.js/lib/languages/typescript";
import yaml from "highlight.js/lib/languages/yaml";
import { PAGE_NAMES } from "~/data/PagesData";
import { BLOG_IMAGE_SIZES, getResponsiveImage } from "~/utils/images";

// Only the languages used by the articles ("yml" is an alias of yaml)
for (const [name, language] of Object.entries({ bash, javascript, json, typescript, yaml })) {
  hljs.registerLanguage(name, language);
}

// Code blocks are highlighted at build time: the HTML gets hljs-* classes, colored by blog.scss
const marked = new Marked(
  markedHighlight({
    langPrefix: "hljs language-",
    highlight: (code, lang) =>
      hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : hljs.highlightAuto(code).value
  })
);

export interface BlogPost {
  slug: string;
  path: string;
  title: string;
  date: string;
  description: string;
  image: string;
  imageSubtitle?: string;
  tags: string[];
  html: string;
}

// Code blocks can scroll horizontally: they take the focus so they can be scrolled with the keyboard. Images get their
// WebP versions and their size, and load when they come near the screen.
function toHtml(markdown: string): string {
  return marked
    .parse(markdown, { async: false })
    .replaceAll("<pre>", '<pre tabindex="0">')
    .replaceAll(/<img src="([^"]+)"/g, (_, src: string) => {
      const image = getResponsiveImage(src);
      const attributes = {
        src: image.src,
        srcset: image.srcSet,
        sizes: image.srcSet && BLOG_IMAGE_SIZES,
        width: image.width,
        height: image.height,
        loading: "lazy",
        decoding: "async"
      };
      const html = Object.entries(attributes)
        .filter(([, value]) => value)
        .map(([name, value]) => name + '="' + value + '"');
      return ["<img", ...html].join(" ");
    });
}

function readPost(file: string): BlogPost {
  const slug = path.basename(path.dirname(file));
  const { data, content } = matter.read(file);
  return {
    slug,
    path: `/blog/${slug}`,
    title: data.title ?? "",
    date: data.date ?? "",
    description: data.description ?? "",
    image: data.image ?? "",
    imageSubtitle: data.imageSubtitle,
    tags: data.tags ?? [],
    html: toHtml(content)
  };
}

/** All posts, newest first. Memoized per render pass. */
export const getAllPosts = cache((): BlogPost[] =>
  fs
    .globSync("content/blog/*/index.md")
    .map(readPost)
    .toSorted((a, b) => Date.parse(b.date) - Date.parse(a.date))
);

/** The post with its newer (previous) and older (next) neighbours. */
export function getPostBySlug(slug: string) {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) {
    return undefined;
  }
  return { post: posts[index], previous: posts[index - 1], next: posts[index + 1] };
}

/** Paths of every page of the site (top-level pages and blog posts), without the locale prefix. */
export function getSitePaths(): string[] {
  return [...PAGE_NAMES.map((page) => `/${page}`), ...getAllPosts().map((post) => post.path)];
}
