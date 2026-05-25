"use client";

import { FormEvent, useState } from "react";
import type { BreakingNews } from "@/types/news";
import { Toast } from "@/components/admin/Toast";

export function BreakingManager({ initialItems }: { initialItems: BreakingNews[] }) {
  const [items, setItems] = useState(initialItems);
  const [headline, setHeadline] = useState("");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: "", tone: "success" as "success" | "error" });

  function showToast(message: string, tone: "success" | "error") {
    setToast({ message, tone });
    window.setTimeout(() => setToast({ message: "", tone }), 3000);
  }

  async function createItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    const response = await fetch("/api/admin/breaking", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        headline,
        slug,
        active: true,
        order: items.length
      })
    });
    setLoading(false);

    if (!response.ok) {
      showToast("உடனடி செய்தியை சேர்க்க முடியவில்லை", "error");
      return;
    }

    const data = (await response.json()) as { item: BreakingNews };
    setItems((current) => [...current, data.item]);
    setHeadline("");
    setSlug("");
    showToast("உடனடி செய்தி சேர்க்கப்பட்டது", "success");
  }

  async function toggleItem(item: BreakingNews) {
    const response = await fetch(`/api/admin/breaking/${item.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !item.active })
    });

    if (!response.ok) {
      showToast("நிலையை மாற்ற முடியவில்லை", "error");
      return;
    }

    const data = (await response.json()) as { item: BreakingNews };
    setItems((current) => current.map((entry) => (entry.id === item.id ? data.item : entry)));
  }

  async function deleteItem(item: BreakingNews) {
    const response = await fetch(`/api/admin/breaking/${item.id}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      showToast("நீக்க முடியவில்லை", "error");
      return;
    }

    setItems((current) => current.filter((entry) => entry.id !== item.id));
    showToast("உடனடி செய்தி நீக்கப்பட்டது", "success");
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
      <Toast message={toast.message} tone={toast.tone} />
      <form
        className="grid content-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
        onSubmit={createItem}
      >
        <h2 className="text-xl font-black">உடனடி செய்தி சேர்க்க</h2>
        <label className="grid gap-2 text-sm font-black">
          Headline
          <textarea
            className="min-h-28 rounded-lg border border-slate-300 bg-white px-4 py-3 leading-8 outline-none focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
            value={headline}
            onChange={(event) => setHeadline(event.target.value)}
            required
          />
        </label>
        <label className="grid gap-2 text-sm font-black">
          Article slug optional
          <input
            className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
            value={slug}
            onChange={(event) => setSlug(event.target.value)}
            placeholder="article-slug"
          />
        </label>
        <button
          className="rounded-lg bg-red-700 px-5 py-3 font-black text-white hover:bg-red-800 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "சேர்க்கிறது..." : "சேர்"}
        </button>
      </form>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-4 text-xl font-black">செயலில் உள்ள/மூடப்பட்ட தலைப்புகள்</h2>
        <div className="grid gap-3">
          {items.map((item) => (
            <div
              className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between"
              key={item.id}
            >
              <div>
                <strong className="block leading-7">{item.headline}</strong>
                {item.slug ? <span className="text-xs text-slate-500">/{item.slug}</span> : null}
              </div>
              <div className="flex gap-2">
                <button
                  className={
                    item.active
                      ? "rounded-lg bg-emerald-100 px-3 py-2 text-xs font-black text-emerald-700"
                      : "rounded-lg bg-slate-100 px-3 py-2 text-xs font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                  }
                  onClick={() => toggleItem(item)}
                >
                  {item.active ? "Active" : "Inactive"}
                </button>
                <button
                  className="rounded-lg bg-red-700 px-3 py-2 text-xs font-black text-white hover:bg-red-800"
                  onClick={() => deleteItem(item)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          {items.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm font-bold text-slate-500 dark:bg-slate-800">
              இன்னும் உடனடி தலைப்புகள் இல்லை.
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
