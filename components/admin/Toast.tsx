"use client";

export function Toast({ message, tone }: { message: string; tone: "success" | "error" }) {
  if (!message) {
    return null;
  }

  return (
    <div
      className={
        tone === "success"
          ? "fixed bottom-5 right-5 z-50 rounded-lg bg-emerald-700 px-5 py-3 text-sm font-black text-white shadow-xl"
          : "fixed bottom-5 right-5 z-50 rounded-lg bg-red-700 px-5 py-3 text-sm font-black text-white shadow-xl"
      }
    >
      {message}
    </div>
  );
}
