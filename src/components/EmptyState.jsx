import { Inbox } from "lucide-react";

export function EmptyState({ title, description }) {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
      <div className="mb-4 rounded-2xl bg-white p-4 text-brand shadow-sm">
        <Inbox size={24} />
      </div>
      <h3 className="font-title text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
        {description}
      </p>
    </div>
  );
}
