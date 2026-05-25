import { AdminShell } from "@/components/admin/AdminShell";
import { BreakingManager } from "@/components/admin/BreakingManager";
import { requireAdminSession } from "@/lib/auth";
import { connectMongo } from "@/lib/db";
import { BreakingNewsModel } from "@/models/BreakingNews";
import { serializeBreakingNews } from "@/lib/serializers";
import type { BreakingNews } from "@/types/news";

export const metadata = {
  title: "Breaking News | Tamilaa News Admin"
};

export default async function AdminBreakingPage() {
  await requireAdminSession();
  let items: BreakingNews[] = [];
  let error = "";

  try {
    await connectMongo();
    const documents = await BreakingNewsModel.find({}).sort({ order: 1, createdAt: -1 }).lean();
    items = documents.map(serializeBreakingNews);
  } catch (caught) {
    error = caught instanceof Error ? caught.message : "Unable to load breaking news";
  }

  return (
    <AdminShell>
      <div className="mb-8">
        <p className="text-sm font-black text-red-700">Breaking News Manager</p>
        <h1 className="text-3xl font-black sm:text-4xl">உடனடி செய்திகள்</h1>
      </div>
      {error ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5 text-sm font-bold text-amber-800">
          {error}
        </div>
      ) : (
        <BreakingManager initialItems={items} />
      )}
    </AdminShell>
  );
}
