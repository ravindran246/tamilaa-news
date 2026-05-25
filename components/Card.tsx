import Image from "next/image";
import Link from "next/link";
import { formatTamilDate } from "@/lib/news";
import type { Article } from "@/types/news";

type CardProps = {
  article: Article;
  featured?: boolean;
};

export function Card({ article, featured = false }: CardProps) {
  return (
    <article
      className={
        featured
          ? "group flex min-w-0 flex-col border-b border-neutral-200 lg:border-b-0"
          : "group flex min-w-0 flex-col border-b border-neutral-200"
      }
    >
      <Link
        className={
          featured
            ? "block aspect-video overflow-hidden bg-stone-100"
            : "block aspect-[16/10] overflow-hidden bg-stone-100"
        }
        href={`/article/${article.slug}`}
      >
        <Image
          src={article.image}
          alt={article.imageAlt}
          width={800}
          height={500}
          loading="eager"
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col py-4">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-neutral-500">
          <span className="font-black text-red-700">{article.category}</span>
          <span>{formatTamilDate(article.publishedAt)}</span>
        </div>
        <h3
          className={
            featured
              ? "my-2 text-3xl font-black leading-snug text-neutral-950 transition group-hover:text-red-800 sm:text-4xl lg:text-5xl"
              : "my-2 text-xl font-black leading-snug text-neutral-950 transition group-hover:text-red-800"
          }
        >
          <Link href={`/article/${article.slug}`} className="decoration-red-700 decoration-2 underline-offset-4 hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mb-4 text-sm leading-7 text-neutral-700 sm:text-base">
          {article.excerpt}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 text-xs font-semibold text-neutral-500">
          <span>{article.location}</span>
          <span>{article.readTime}</span>
        </div>
      </div>
    </article>
  );
}
