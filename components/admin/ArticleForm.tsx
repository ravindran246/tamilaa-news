"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useRef, useState } from "react";
import { NEWS_CATEGORIES } from "@/lib/constants";
import { calculateReadTime, generateSlug } from "@/lib/article-utils";
import type { Article, ArticleStatus, NewsCategory } from "@/types/news";
import { Toast } from "@/components/admin/Toast";

type ArticleFormProps = {
  article?: Article;
};

type ToastState = {
  message: string;
  tone: "success" | "error";
};

const emptyImage =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=80";

export function ArticleForm({ article }: ArticleFormProps) {
  const router = useRouter();
  const editorRef = useRef<HTMLDivElement>(null);
  const [title, setTitle] = useState(article?.title ?? "");
  const [slug, setSlug] = useState(article?.slug ?? "");
  const [excerpt, setExcerpt] = useState(article?.excerpt ?? "");
  const [category, setCategory] = useState<NewsCategory>(article?.category ?? "இலங்கை");
  const [location, setLocation] = useState(article?.location ?? "கொழும்பு");
  const [author, setAuthor] = useState(article?.author ?? "தமிழா நியூஸ் செய்தியகம்");
  const [status, setStatus] = useState<ArticleStatus>(article?.status ?? "draft");
  const [isBreaking, setIsBreaking] = useState(Boolean(article?.isBreaking));
  const [image, setImage] = useState(article?.image ?? emptyImage);
  const [imageAlt, setImageAlt] = useState(article?.imageAlt ?? "");
  const [bodyText, setBodyText] = useState((article?.body ?? []).join("\n\n"));
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<ToastState>({ message: "", tone: "success" });

  const readTime = useMemo(
    () => calculateReadTime(bodyText.split(/\n{2,}/).filter(Boolean)),
    [bodyText]
  );

  function showToast(message: string, tone: ToastState["tone"]) {
    setToast({ message, tone });
    window.setTimeout(() => setToast({ message: "", tone }), 3000);
  }

  function syncTitle(value: string) {
    setTitle(value);
    if (!article && !slug) {
      setSlug(generateSlug(value));
    }
  }

  function applyFormat(command: "bold" | "italic" | "insertUnorderedList") {
    editorRef.current?.focus();
    document.execCommand(command);
    setBodyText(editorRef.current?.innerText ?? "");
  }

  function onImageFile(file?: File) {
    if (!file) {
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);

    const payload = {
      title,
      slug,
      excerpt,
      category,
      location,
      author,
      status,
      isBreaking,
      image,
      imageAlt: imageAlt || title,
      body: bodyText.split(/\n{2,}/).map((item) => item.trim()).filter(Boolean)
    };

    const response = await fetch(
      article?._id ? `/api/admin/articles/${article._id}` : "/api/admin/articles",
      {
        method: article?._id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }
    );

    setLoading(false);

    if (!response.ok) {
      const data = (await response.json()) as { message?: string };
      showToast(data.message ?? "செய்தியை சேமிக்க முடியவில்லை", "error");
      return;
    }

    showToast("செய்தி சேமிக்கப்பட்டது", "success");
    router.push("/admin/articles");
    router.refresh();
  }

  return (
    <form className="grid gap-6" onSubmit={onSubmit}>
      <Toast message={toast.message} tone={toast.tone} />
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <section className="grid gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <label className="grid gap-2 text-sm font-black">
            தலைப்பு
            <input
              className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-base outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
              value={title}
              onChange={(event) => syncTitle(event.target.value)}
              required
            />
          </label>

          <div className="grid gap-5 md:grid-cols-2">
            <label className="grid gap-2 text-sm font-black">
              Slug
              <input
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
                value={slug}
                onChange={(event) => setSlug(generateSlug(event.target.value))}
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-black">
              வகை
              <select
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
                value={category}
                onChange={(event) => setCategory(event.target.value as NewsCategory)}
              >
                {NEWS_CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="grid gap-2 text-sm font-black">
            சுருக்கம்
            <textarea
              className="min-h-28 rounded-lg border border-slate-300 bg-white px-4 py-3 leading-8 outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100 dark:border-slate-700 dark:bg-slate-950"
              value={excerpt}
              onChange={(event) => setExcerpt(event.target.value)}
              required
            />
          </label>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap gap-2 border-b border-slate-200 p-3 dark:border-slate-800">
              <button
                className="rounded-md bg-slate-100 px-3 py-2 text-sm font-black hover:bg-slate-200 dark:bg-slate-800"
                type="button"
                onClick={() => applyFormat("bold")}
              >
                B
              </button>
              <button
                className="rounded-md bg-slate-100 px-3 py-2 text-sm font-black italic hover:bg-slate-200 dark:bg-slate-800"
                type="button"
                onClick={() => applyFormat("italic")}
              >
                I
              </button>
              <button
                className="rounded-md bg-slate-100 px-3 py-2 text-sm font-black hover:bg-slate-200 dark:bg-slate-800"
                type="button"
                onClick={() => applyFormat("insertUnorderedList")}
              >
                பட்டியல்
              </button>
              <span className="ml-auto self-center text-xs font-bold text-slate-500">
                {readTime}
              </span>
            </div>
            <div
              className="min-h-72 whitespace-pre-wrap px-4 py-4 text-base leading-9 outline-none"
              contentEditable
              ref={editorRef}
              suppressContentEditableWarning
              onInput={(event) => setBodyText(event.currentTarget.innerText)}
            >
              {bodyText}
            </div>
          </div>
        </section>

        <aside className="grid content-start gap-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-black">வெளியீடு</h2>
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-black">
                நிலை
                <select
                  className="rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none dark:border-slate-700 dark:bg-slate-950"
                  value={status}
                  onChange={(event) => setStatus(event.target.value as ArticleStatus)}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </label>
              <label className="flex items-center gap-3 text-sm font-black">
                <input
                  checked={isBreaking}
                  className="h-5 w-5 accent-red-700"
                  type="checkbox"
                  onChange={(event) => setIsBreaking(event.target.checked)}
                />
                உடனடி செய்தியாக குறிக்கவும்
              </label>
              <button
                className="rounded-lg bg-red-700 px-5 py-3 font-black text-white transition hover:bg-red-800 disabled:opacity-60"
                disabled={loading}
              >
                {loading ? "சேமிக்கிறது..." : "சேமி"}
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-black">Thumbnail</h2>
            <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-lg bg-slate-100">
              {image ? (
                <Image alt={imageAlt || title || "Preview"} className="object-cover" fill src={image} />
              ) : null}
            </div>
            <div className="grid gap-3">
              <input
                className="text-sm"
                type="file"
                accept="image/*"
                onChange={(event) => onImageFile(event.target.files?.[0])}
              />
              <input
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
                placeholder="Image URL or uploaded data URL"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                required
              />
              <input
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
                placeholder="Alt text"
                value={imageAlt}
                onChange={(event) => setImageAlt(event.target.value)}
              />
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="mb-4 text-lg font-black">செய்தி விவரம்</h2>
            <div className="grid gap-3">
              <input
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
                placeholder="இடம்"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
              <input
                className="rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none dark:border-slate-700 dark:bg-slate-950"
                placeholder="ஆசிரியர்"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
              />
            </div>
          </section>
        </aside>
      </div>
    </form>
  );
}
