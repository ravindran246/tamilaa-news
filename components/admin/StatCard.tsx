type StatCardProps = {
  label: string;
  value: number | string;
  tone?: "red" | "emerald" | "amber" | "slate";
};

const tones = {
  red: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-200",
  emerald:
    "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
  amber:
    "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200",
  slate:
    "border-slate-200 bg-white text-slate-950 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
};

export function StatCard({ label, value, tone = "slate" }: StatCardProps) {
  return (
    <div className={`rounded-xl border p-5 shadow-sm ${tones[tone]}`}>
      <p className="text-sm font-bold opacity-75">{label}</p>
      <strong className="mt-3 block text-4xl font-black leading-none">{value}</strong>
    </div>
  );
}
