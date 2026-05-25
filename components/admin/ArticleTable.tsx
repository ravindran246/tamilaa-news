"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Article } from "@/types/news";
import { Toast } from "@/components/admin/Toast";

export function ArticleTable({ articles }: { articles: Article[] }) {
  const router = useRouter();
  const [loadingId, setLoadingId] = useState("");
  const [toast, setToast] = useState({ message: "", tone: "success" as "success" | "error" });

  function showToast(message: string, tone: "success" | "error") {
    setToast({ message, tone });
    window.setTimeout(() => setToast({ message: "", tone }), 3000);
  }

  async function removeArticle(id: string) {
    if (!window.confirm("இந்த செய்தியை நீக்கவா?")) {
      return;
    }

    setLoadingId(id);
    const response = await fetch(`/api/admin/articles/${id}`, { method: "DELETE" });
    setLoadingId("");

    if (!response.ok) {
      showToast("செய்தியை நீக்க முடியவில்லை", "error");
      return;
    }

    showToast("செய்தி நீக்கப்பட்டது", "success");
    router.refresh();
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <Toast message={toast.message} tone={toast.tone} />
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            <tr>
              <th className="px-4 py-3">தலைப்பு</th>
              <th className="px-4 py-3">வகை</th>
              <th className="px-4 py-3">நிலை</th>
              <th className="px-4 py-3">உடனடி</th>
              <th className="px-4 py-3 text-right">செயல்கள்</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {articles.map((article) => (
              <tr key={article.id}>
                <td className="max-w-md px-4 py-4">
                  <strong className="block leading-7">{article.title}</strong>
                  <span className="text-xs text-slate-500">/{article.slug}</span>
                </td>
                <td className="px-4 py-4 font-bold">{article.category}</td>
                <td className="px-4 py-4">
                  <span
                    className={
                      article.status === "published"
                        ? "rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700"
                        : "rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700"
                    }
                  >
                    {article.status === "published" ? "Published" : "Draft"}
                  </span>
                </td>
                <td className="px-4 py-4">{article.isBreaking ? "ஆம்" : "இல்லை"}</td>
                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <Link
                      className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-black hover:border-red-700 hover:text-red-700 dark:border-slate-700"
                      href={`/admin/articles/${article.id}/edit`}
                    >
                      Edit
                    </Link>
                    <button
                      className="rounded-lg bg-red-700 px-3 py-2 text-xs font-black text-white hover:bg-red-800 disabled:opacity-60"
                      disabled={loadingId === article.id}
                      onClick={() => removeArticle(article.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
