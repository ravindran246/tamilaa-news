import news from "@/data/news.json";
import type { Article, NewsCategory } from "@/types/news";
import { connectMongo, hasMongoUri } from "@/lib/db";
import { ArticleModel } from "@/models/Article";
import { BreakingNewsModel } from "@/models/BreakingNews";
import { serializeArticle, serializeBreakingNews } from "@/lib/serializers";

const articles = news as Article[];

export function getAllArticles(): Article[] {
  return [...articles].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

export function getBreakingArticles(): Article[] {
  return getAllArticles().filter((article) => article.isBreaking);
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: NewsCategory): Article[] {
  return getAllArticles().filter((article) => article.category === category);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  return getAllArticles()
    .filter(
      (item) =>
        item.slug !== article.slug &&
        (item.category === article.category || item.location === article.location)
    )
    .slice(0, limit);
}

export function formatTamilDate(value: string): string {
  return new Intl.DateTimeFormat("ta-LK", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Colombo"
  }).format(new Date(value));
}

export async function getPublishedArticles(): Promise<Article[]> {
  if (!hasMongoUri()) {
    return getAllArticles().filter((article) => article.status !== "draft");
  }

  try {
    await connectMongo();
    const documents = await ArticleModel.find({ status: "published" })
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();
    return documents.map(serializeArticle);
  } catch {
    return getAllArticles().filter((article) => article.status !== "draft");
  }
}

export async function getAdminArticles(): Promise<Article[]> {
  await connectMongo();
  const documents = await ArticleModel.find({})
    .sort({ createdAt: -1 })
    .lean();
  return documents.map(serializeArticle);
}

export async function getAdminArticleById(id: string): Promise<Article | null> {
  await connectMongo();
  const document = await ArticleModel.findById(id).lean();
  return document ? serializeArticle(document) : null;
}

export async function getPublicArticleBySlug(slug: string): Promise<Article | undefined> {
  if (!hasMongoUri()) {
    return getArticleBySlug(slug);
  }

  try {
    await connectMongo();
    const document = await ArticleModel.findOne({
      slug,
      status: "published"
    }).lean();
    return document ? serializeArticle(document) : getArticleBySlug(slug);
  } catch {
    return getArticleBySlug(slug);
  }
}

export async function getActiveBreakingNews() {
  if (!hasMongoUri()) {
    return getBreakingArticles().map((article, index) => ({
      id: article.id,
      headline: article.title,
      slug: article.slug,
      active: true,
      order: index
    }));
  }

  try {
    await connectMongo();
    const documents = await BreakingNewsModel.find({ active: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return documents.map(serializeBreakingNews);
  } catch {
    return getBreakingArticles().map((article, index) => ({
      id: article.id,
      headline: article.title,
      slug: article.slug,
      active: true,
      order: index
    }));
  }
}
