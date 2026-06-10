import { CheckCircle2, Info, OctagonAlert } from "lucide-react";
import { useAppContext } from "../utils/app-context";

const icons = {
  success: CheckCircle2,
  error: OctagonAlert,
  info: Info,
};

const classes = {
  success: "border-emerald-200 bg-emerald-50 text-emerald-700",
  error: "border-rose-200 bg-rose-50 text-rose-700",
  info: "border-sky-200 bg-sky-50 text-sky-700",
};

export function ToastViewport() {
  const { toasts } = useAppContext();

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-[60] flex w-full max-w-sm flex-col gap-3">
      {toasts.map((toast) => {
        const Icon = icons[toast.type] || Info;
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-2xl border px-4 py-4 shadow-soft ${classes[toast.type] || classes.info}`}
          >
            <Icon size={18} className="mt-0.5 shrink-0" />
            <p className="text-sm font-medium">{toast.title}</p>
          </div>
        );
      })}
    </div>
  );
}
