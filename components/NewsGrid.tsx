import type { Article } from "@/types/news";
import { Card } from "@/components/Card";

type NewsGridProps = {
  articles: Article[];
};

export function NewsGrid({ articles }: NewsGridProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <Card key={article.id} article={article} />
      ))}
    </div>
  );
}
