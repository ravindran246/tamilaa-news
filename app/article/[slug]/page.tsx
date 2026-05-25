import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Card } from "@/components/Card";
import { SectionHeading } from "@/components/SectionHeading";
import {
  formatTamilDate,
  getPublishedArticles,
  getPublicArticleBySlug,
  getRelatedArticles
} from "@/lib/news";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const articles = await getPublishedArticles();
  return articles.map((article) => ({
    slug: article.slug
  }));
}

export async function generateMetadata({
  params
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);

  if (!article) {
    return {
      title: "செய்தி இல்லை"
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
      authors: [article.author],
      images: [
        {
          url: article.image,
          alt: article.imageAlt
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [article.image]
    }
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article);

  return (
    <main className="bg-[linear-gradient(#f4f3ef_0_410px,#ffffff_410px)]">
      <article className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="mt-2 font-black text-red-700">{article.category}</div>
        <h1 className="my-3 text-4xl font-black leading-tight text-neutral-950 sm:text-5xl lg:text-6xl">
          {article.title}
        </h1>
        <p className="mb-4 text-lg leading-9 text-neutral-800 sm:text-xl">
          {article.excerpt}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-neutral-500 sm:text-sm">
          <span>{article.author}</span>
          <span>{formatTamilDate(article.publishedAt)}</span>
          <span>{article.readTime}</span>
        </div>
        <div className="my-6 aspect-video overflow-hidden bg-stone-100">
          <Image
            src={article.image}
            alt={article.imageAlt}
            width={800}
            height={500}
            loading="eager"
            sizes="(max-width: 900px) 100vw, 900px"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="mx-auto max-w-3xl border-l-4 border-red-700 pl-5">
          {article.body.map((paragraph) => (
            <p
              className="mb-5 text-lg leading-10 text-neutral-900"
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {related.length > 0 ? (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
          <SectionHeading kicker="மேலும் படிக்க" title="தொடர்புடைய செய்திகள்" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <Card article={item} key={item.id} />
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
