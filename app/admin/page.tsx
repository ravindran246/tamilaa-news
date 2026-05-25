import Link from "next/link";
import { AdminShell } from "@/components/admin/AdminShell";
import { StatCard } from "@/components/admin/StatCard";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { ArticleModel } from "@/models/Article";
import { BreakingNewsModel } from "@/models/BreakingNews";
import { serializeArticle } from "@/lib/serializers";

export const metadata = {
  title: "Dashboard | Tamilaa News Admin"
};

export default async function AdminDashboardPage() {
  await requireAdminSession();

  let error = "";
  let totalArticles = 0;
  let categoryCount = 0;
  let breakingCount = 0;
  let latestPosts: ReturnType<typeof serializeArticle>[] = [];

  try {
    await connectMongo();
    const [total, categories, breaking, latest] = await Promise.all([
      ArticleModel.countDocuments(),
      ArticleModel.distinct("category"),
      BreakingNewsModel.countDocuments({ active: true }),
      ArticleModel.find({}).sort({ createdAt: -1 }).limit(5).lean()
    ]);

    totalArticles = total;
    categoryCount = categories.length;
    breakingCount = breaking;
    latestPosts = latest.map(serializeArticle);
  } catch (caught) {
    error = caught instanceof Error ? caught.message : "Dashboard data unavailable";
  }

  return (
    <AdminShell>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-black text-red-700">Tamilaa News</p>
          <h1 className="text-3xl font-black sm:text-4xl">Admin Dashboard</h1>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            கட்டுரைகள், பிரிவுகள் மற்றும் உடனடி செய்திகளை ஒரே இடத்தில் நிர்வகிக்கவும்.
          </p>
        </div>
        <Link
          className="rounded-lg bg-red-700 px-5 py-3 text-sm font-black text-white hover:bg-red-800"
          href="/admin/articles/new"
        >
          புதிய செய்தி
        </Link>
      </div>

      {error ? (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm font-bold leading-7 text-amber-800">
          {error}. `.env.local` கோப்பில் MongoDB மற்றும் admin values அமைக்கவும்.
        </div>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total articles" value={totalArticles} tone="red" />
        <StatCard label="Categories" value={categoryCount} tone="emerald" />
        <StatCard label="Breaking news" value={breakingCount} tone="amber" />
        <StatCard label="Latest posts" value={latestPosts.length} />
      </section>

      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-xl font-black">Latest posts</h2>
        <div className="grid gap-3">
          {latestPosts.map((post) => (
            <Link
              className="flex flex-col gap-1 rounded-lg border border-slate-200 p-4 transition hover:border-red-700 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between"
              href={`/admin/articles/${post.id}/edit`}
              key={post.id}
            >
              <strong className="leading-7">{post.title}</strong>
              <span className="text-xs font-black text-slate-500">
                {post.status === "published" ? "Published" : "Draft"}
              </span>
            </Link>
          ))}
          {latestPosts.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm font-bold text-slate-500 dark:bg-slate-800">
              இன்னும் பதிவுகள் இல்லை.
            </p>
          ) : null}
        </div>
      </section>
    </AdminShell>
  );
}
