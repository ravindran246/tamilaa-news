import { BreakingTicker } from "@/components/BreakingTicker";
import { Card } from "@/components/Card";
import { NewsGrid } from "@/components/NewsGrid";
import { SectionHeading } from "@/components/SectionHeading";
import type { Article } from "@/types/news";
import { getActiveBreakingNews } from "@/lib/news";
import { headers } from "next/headers";

type NewsApiResponse = {
  articles: Article[];
};

export const dynamic = "force-dynamic";

async function getNewsFromApi(): Promise<Article[]> {
  const headerStore = await headers();
  const host = headerStore.get("host") ?? "localhost:3000";
  const protocol = host.includes("localhost") ? "http" : "https";
  const response = await fetch(`${protocol}://${host}/api/news`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Unable to load news API data");
  }

  const data = (await response.json()) as NewsApiResponse;
  return data.articles;
}

export default async function Home() {
  const [articles, managedBreaking] = await Promise.all([
    getNewsFromApi(),
    getActiveBreakingNews()
  ]);
  const [lead, secondary, ...rest] = articles;
  const categories = Array.from(new Set(articles.map((article) => article.category)));
  const breaking = managedBreaking.length > 0
    ? managedBreaking
    : articles.filter((article) => article.isBreaking);

  return (
    <main className="bg-white">
      <BreakingTicker articles={breaking} />

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.65fr_0.85fr]">
        <div>{lead ? <Card article={lead} featured /> : null}</div>
        <aside
          className="border-t-4 border-red-700 bg-stone-100 p-4 sm:p-5"
          aria-label="சமீபத்திய செய்திகள்"
        >
          <SectionHeading kicker="இப்போது" title="சமீபத்தியவை" />
          {[secondary, ...rest.slice(0, 3)].filter(Boolean).map((article) => (
            <a
              className="grid gap-1 border-b border-stone-300 py-4 transition hover:translate-x-1 hover:text-red-800"
              href={`/article/${article.slug}`}
              key={article.id}
            >
              <span className="text-xs font-black text-emerald-800">
                {article.category}
              </span>
              <strong className="text-base font-black leading-7 text-neutral-950">
                {article.title}
              </strong>
            </a>
          ))}
        </aside>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <SectionHeading kicker="முழு செய்தி அறை" title="முக்கிய செய்திகள்" />
        <NewsGrid articles={rest} />
      </section>

      {categories.map((category) => {
        const categoryArticles = articles.filter((article) => article.category === category);

        return (
          <section
            className="mx-auto max-w-7xl px-4 py-6 sm:px-6"
            id={category}
            key={category}
          >
            <SectionHeading title={category} />
            <NewsGrid articles={categoryArticles.slice(0, 3)} />
          </section>
        );
      })}
    </main>
  );
}
