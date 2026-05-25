import { DEFAULT_AUTHOR } from "@/lib/constants";
import type { ArticleStatus, NewsCategory } from "@/types/news";

export type ArticleInput = {
  title: string;
  slug?: string;
  excerpt: string;
  category: NewsCategory;
  location?: string;
  author?: string;
  image: string;
  imageAlt?: string;
  isBreaking?: boolean;
  body: string[];
  status?: ArticleStatus;
};

export function generateSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96);
}

export function calculateReadTime(body: string[]) {
  const wordCount = body.join(" ").trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 180));
  return `${minutes} நிமிட வாசிப்பு`;
}

export function normalizeArticleInput(input: Partial<ArticleInput>) {
  const body = Array.isArray(input.body)
    ? input.body.map((item) => String(item).trim()).filter(Boolean)
    : [];

  if (!input.title || !input.excerpt || !input.category || !input.image || body.length === 0) {
    throw new Error("Title, excerpt, category, image and body are required");
  }

  const slug = generateSlug(input.slug || input.title);

  if (!slug) {
    throw new Error("A valid slug is required");
  }

  const status: ArticleStatus = input.status === "published" ? "published" : "draft";

  return {
    title: String(input.title).trim(),
    slug,
    excerpt: String(input.excerpt).trim(),
    category: input.category,
    location: String(input.location || "கொழும்பு").trim(),
    author: String(input.author || DEFAULT_AUTHOR).trim(),
    image: String(input.image).trim(),
    imageAlt: String(input.imageAlt || input.title || "செய்தி படம்").trim(),
    isBreaking: Boolean(input.isBreaking),
    readTime: calculateReadTime(body),
    body,
    status,
    ...(status === "published" ? { publishedAt: new Date() } : {})
  };
}
