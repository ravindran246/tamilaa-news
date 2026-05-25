import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { requireAdminSession } from "@/lib/auth";
import { getAdminArticleById } from "@/lib/news";

type EditArticlePageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Edit Article | Tamilaa News Admin"
};

export default async function EditArticlePage({ params }: EditArticlePageProps) {
  await requireAdminSession();
  const { id } = await params;
  const article = await getAdminArticleById(id);

  if (!article) {
    notFound();
  }

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="text-sm font-black text-red-700">Edit article</p>
        <h1 className="text-3xl font-black sm:text-4xl">செய்தியை திருத்து</h1>
      </div>
      <ArticleForm article={article} />
    </AdminShell>
  );
}
