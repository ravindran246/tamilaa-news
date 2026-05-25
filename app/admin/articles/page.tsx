import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleTable } from "@/components/admin/ArticleTable";
import { requireAdminSession } from "@/lib/auth";
import { getAdminArticles } from "@/lib/news";
import type { Article } from "@/types/news";

export const metadata = {
  title: "Articles | Tamilaa News Admin"
};

export default async function AdminArticlesPage() {
  await requireAdminSession();
  let articles: Article[] = [];
  let error = "";

  try {
    articles = await getAdminArticles();
  } catch (caught) {
    error = caught instanceof Error ? caught.message : "Unable to load articles";
  }

  return (
    <AdminShell>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black text-red-700">News Management</p>
          <h1 className="text-3xl font-black sm:text-4xl">செய்திகள்</h1>
        </div>
        <Link
          className="rounded-lg bg-red-700 px-5 py-3 text-sm font-black text-white hover:bg-red-800"
          href="/admin/articles/new"
        >
          புதிய செய்தி
        </Link>
      </div>
      {error ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm font-bold text-amber-800">
          {error}
        </div>
      ) : (
        <ArticleTable articles={articles} />
      )}
    </AdminShell>
  );
}
