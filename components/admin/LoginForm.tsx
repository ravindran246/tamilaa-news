"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: formData.get("username"),
        password: formData.get("password")
      })
    });

    setLoading(false);

    if (!response.ok) {
      const data = (await response.json()) as { message?: string };
      setError(data.message ?? "உள்நுழைய முடியவில்லை");
      return;
    }

    router.push(searchParams.get("next") || "/admin");
    router.refresh();
  }

  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </div>
      ) : null}
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        பயனர் பெயர்
        <input
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100"
          name="username"
          defaultValue="admin"
          required
        />
      </label>
      <label className="grid gap-2 text-sm font-bold text-slate-700">
        கடவுச்சொல்
        <input
          className="rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-red-700 focus:ring-4 focus:ring-red-100"
          name="password"
          type="password"
          required
        />
      </label>
      <button
        className="rounded-lg bg-red-700 px-5 py-3 font-black text-white transition hover:bg-red-800 disabled:opacity-60"
        disabled={loading}
      >
        {loading ? "சரிபார்க்கிறது..." : "Admin Login"}
      </button>
    </form>
  );
}
