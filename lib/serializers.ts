import type { Article, BreakingNews } from "@/types/news";

type MongoLike = {
  _id: { toString(): string };
  createdAt?: Date;
  updatedAt?: Date;
  publishedAt?: Date;
  [key: string]: unknown;
};

export function serializeArticle(document: MongoLike): Article {
  return {
    id: document._id.toString(),
    _id: document._id.toString(),
    slug: String(document.slug),
    title: String(document.title),
    excerpt: String(document.excerpt),
    category: document.category as Article["category"],
    location: String(document.location ?? ""),
    publishedAt: (document.publishedAt ?? new Date()).toISOString(),
    author: String(document.author),
    image: String(document.image),
    imageAlt: String(document.imageAlt ?? "செய்தி படம்"),
    isBreaking: Boolean(document.isBreaking),
    readTime: String(document.readTime),
    body: Array.isArray(document.body) ? document.body.map(String) : [],
    status: document.status as Article["status"],
    createdAt: document.createdAt?.toISOString(),
    updatedAt: document.updatedAt?.toISOString()
  };
}

export function serializeBreakingNews(document: MongoLike): BreakingNews {
  return {
    id: document._id.toString(),
    _id: document._id.toString(),
    headline: String(document.headline),
    slug: document.slug ? String(document.slug) : undefined,
    active: Boolean(document.active),
    order: Number(document.order ?? 0),
    createdAt: document.createdAt?.toISOString(),
    updatedAt: document.updatedAt?.toISOString()
  };
}
