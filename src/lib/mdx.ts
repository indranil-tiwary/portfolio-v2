import fs from "fs";
import path from "path";
import matter from "gray-matter";

const moviesDirectory = path.join(process.cwd(), "content/blog");

export interface BlogPost {
  slug: string;
  meta: {
    title: string;
    date: string;
    description: string;
    tags?: string[];
    [key: string]: any;
  };
  content: string;
  headings: Heading[];
}

export interface Heading {
  level: number;
  text: string;
  slug: string;
}

function getHeadings(content: string): Heading[] {
  const regex = /^(#{1,6})\s+(.+)$/gm;
  const headings: Heading[] = [];
  let match;

  while ((match = regex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2];
    // Simple slugify
    const slug = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    headings.push({ level, text, slug });
  }

  return headings;
}

export function getPostSlugs() {
  if (!fs.existsSync(moviesDirectory)) return [];
  return fs.readdirSync(moviesDirectory).filter((file) => file.endsWith(".mdx"));
}

// Safe slug handling
export function getPostBySlug(slug: string): BlogPost {
  if (!slug) throw new Error("Slug is required");
  const realSlug = slug.replace(/\.mdx$/, "");
  const fullPath = path.join(moviesDirectory, `${realSlug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug: realSlug,
    meta: data as BlogPost["meta"],
    content,
    headings: getHeadings(content),
  };
}

export function getAllPosts(): BlogPost[] {
  const slugs = getPostSlugs();
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    // Sort posts by date in descending order
    .sort((post1, post2) => (post1.meta.date > post2.meta.date ? -1 : 1));
  return posts;
}
