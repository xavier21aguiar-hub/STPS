import { Bell, ChevronDown, UserCircle2 } from "lucide-react";
import { useAppContext } from "../utils/app-context";
import { Tooltip } from "./Tooltip";

export function Header({ onOpenSidebar }) {
  const { currentUser, notifications } = useAppContext();

  return (
    <header className="sticky top-0 z-20 flex items-center justify-between rounded-[2rem] bg-white/95 px-5 py-4 shadow-soft backdrop-blur">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="btn-secondary lg:hidden"
        >
          Menú
        </button>
        <div>
          <p className="text-sm text-slate-500">Bienvenido</p>
          <h2 className="font-title text-xl font-bold text-slate-900">
            {currentUser?.name || "Docente STPS"}
          </h2>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Tooltip text={`${notifications.length} notificaciones activas`}>
          <button
            type="button"
            className="relative rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200"
            aria-label="Notificaciones"
          >
            <Bell size={18} />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-[10px] font-bold text-white">
              {notifications.length}
            </span>
          </button>
        </Tooltip>
        <div className="flex items-center gap-3 rounded-2xl bg-slate-100 px-3 py-2">
          <div className="rounded-2xl bg-brand/10 p-2 text-brand">
            <UserCircle2 size={22} />
          </div>
          <div className="hidden text-left md:block">
            <p className="text-sm font-semibold text-slate-700">
              {currentUser?.role || "Docente"}
            </p>
            <p className="text-xs text-slate-500">{currentUser?.email}</p>
          </div>
          <ChevronDown size={16} className="text-slate-500" />
        </div>
      </div>
    </header>
  );
}
