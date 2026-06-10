import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function DashboardCard({ title, description, icon: Icon, to, accent }) {
  return (
    <Link
      to={to}
      className="group card relative overflow-hidden p-6 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
      <div className="mb-4 inline-flex rounded-2xl bg-slate-100 p-3 text-brand">
        <Icon size={22} />
      </div>
      <h3 className="font-title text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
        Ir al módulo
        <ArrowRight size={16} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
