import { LoaderCircle } from "lucide-react";

export function LoadingOverlay({ label = "Procesando..." }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-brand/10 bg-brand/5 px-4 py-3 text-sm text-brand">
      <LoaderCircle className="animate-spin" size={18} />
      <span>{label}</span>
    </div>
  );
}
