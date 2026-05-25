import { AdminShell } from "@/components/admin/AdminShell";
import { ArticleForm } from "@/components/admin/ArticleForm";
import { requireAdminSession } from "@/lib/auth";

export const metadata = {
  title: "New Article | Tamilaa News Admin"
};

export default async function NewArticlePage() {
  await requireAdminSession();

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="text-sm font-black text-red-700">Create article</p>
        <h1 className="text-3xl font-black sm:text-4xl">புதிய செய்தி</h1>
      </div>
      <ArticleForm />
    </AdminShell>
  );
}
