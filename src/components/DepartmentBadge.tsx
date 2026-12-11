import React from "react";

const BADGE_STYLES: Record<string, string> = {
  IT: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  HR: "bg-rose-50 text-rose-700 border-rose-200/70",
  Finance: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
  Marketing: "bg-amber-50 text-amber-700 border-amber-200/70",
  Operations: "bg-cyan-50 text-cyan-700 border-cyan-200/70",
  Sales: "bg-violet-50 text-violet-700 border-violet-200/70",
};

export function DepartmentBadge({ department }: { department: string }) {
  const style =
    BADGE_STYLES[department] ?? "bg-slate-100 text-slate-700 border-slate-200";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${style}`}
    >
      {department}
    </span>
  );
}
