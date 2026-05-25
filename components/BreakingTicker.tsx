import Link from "next/link";
import type { Article, BreakingNews } from "@/types/news";

type BreakingTickerProps = {
  articles: Array<Article | BreakingNews>;
};

function getHeadline(item: Article | BreakingNews) {
  return "headline" in item ? item.headline : item.title;
}

function getHref(item: Article | BreakingNews) {
  if ("slug" in item && item.slug) {
    return `/article/${item.slug}`;
  }

  return "#";
}

export function BreakingTicker({ articles }: BreakingTickerProps) {
  const items = articles.length > 0 ? articles : [];

  return (
    <section
      className="flex overflow-hidden bg-red-700 text-white shadow-sm"
      aria-label="முக்கிய செய்திகள்"
    >
      <div className="shrink-0 bg-red-950 px-4 py-3 text-sm font-black sm:px-6">
        உடனடி
      </div>
      <div className="min-w-0 flex-1 overflow-hidden">
        <div className="ticker-content inline-flex min-w-max gap-8 py-3">
          {[...items, ...items].map((article, index) => (
            <Link
              className="whitespace-nowrap text-sm font-bold transition-opacity hover:opacity-80 sm:text-base"
              href={getHref(article)}
              key={`${article.id}-${index}`}
            >
              {getHeadline(article)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
