"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

const navItems = [
  { href: "/admin", label: "மேலோட்டம்" },
  { href: "/admin/articles", label: "செய்திகள்" },
  { href: "/admin/articles/new", label: "புதிய செய்தி" },
  { href: "/admin/breaking", label: "உடனடி செய்திகள்" }
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function logout() {
    setLoading(true);
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-slate-100 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-b border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:border-b-0 lg:border-r">
          <Link href="/admin" className="block font-serif text-3xl font-black">
            <span className="text-red-700">Tamilaa</span>{" "}
            <span className="text-slate-950 dark:text-white">Admin</span>
          </Link>
          <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
            தமிழ் செய்தி அறை நிர்வாக மையம்
          </p>
          <nav className="mt-7 grid gap-2">
            {navItems.map((item) => {
              const active =
                item.href === "/admin" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  className={
                    active
                      ? "rounded-lg bg-red-700 px-4 py-3 text-sm font-black text-white"
                      : "rounded-lg px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-red-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  }
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            className="mt-8 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-black transition hover:border-red-700 hover:text-red-700 disabled:opacity-60 dark:border-slate-700"
            disabled={loading}
            onClick={logout}
          >
            {loading ? "வெளியேறுகிறது..." : "வெளியேறு"}
          </button>
        </aside>
        <section className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</section>
      </div>
    </main>
  );
}
