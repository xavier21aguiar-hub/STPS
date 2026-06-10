import { LogOut, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../assets/stps-mark.svg";
import { sidebarItems } from "../utils/constants";

function linkClass(isActive, collapsed) {
  return [
    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
    isActive
      ? "bg-brand text-white shadow-lg shadow-brand/20"
      : "text-slate-600 hover:bg-slate-100 hover:text-brand",
    collapsed ? "justify-center px-3" : "",
  ].join(" ");
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  onRequestLogout,
}) {
  return (
    <>
      {mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"
          onClick={onCloseMobile}
          aria-label="Cerrar menú"
        />
      ) : null}
      <aside
        className={[
          "fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-soft transition-all duration-300",
          collapsed ? "w-24" : "w-80",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        ].join(" ")}
      >
        <div className="mb-8 flex items-center justify-between gap-3">
          {!collapsed ? (
            <img src={logo} alt="STPS" className="h-12 w-auto" />
          ) : (
            <div className="mx-auto rounded-2xl bg-brand px-3 py-2 text-sm font-bold text-white">
              STPS
            </div>
          )}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200"
              aria-label="Colapsar menú"
            >
              <Menu size={18} />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-2xl bg-slate-100 p-3 text-slate-600 transition hover:bg-slate-200 lg:hidden"
              aria-label="Cerrar menú lateral"
            >
              <X size={18} />
            </button>
          </div>
        </div>
        <nav className="flex-1 space-y-2">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink key={item.path} to={item.path} className={({ isActive }) => linkClass(isActive, collapsed)}>
                <Icon size={20} />
                {!collapsed ? <span>{item.label}</span> : null}
              </NavLink>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={onRequestLogout}
          className="mt-6 flex items-center justify-center gap-3 rounded-2xl bg-danger/10 px-4 py-3 text-sm font-semibold text-danger transition hover:bg-danger/15"
        >
          <LogOut size={18} />
          {!collapsed ? <span>Cerrar sesión</span> : null}
        </button>
      </aside>
    </>
  );
}
