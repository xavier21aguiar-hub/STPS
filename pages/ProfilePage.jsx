import { Building2, IdCard, Mail, PencilLine } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../utils/app-context";

export function ProfilePage() {
  const { currentUser } = useAppContext();

  const rows = [
    { label: "RFC", value: currentUser?.rfc, icon: IdCard },
    { label: "CURP", value: currentUser?.curp, icon: IdCard },
    { label: "Correo electrónico", value: currentUser?.email, icon: Mail },
    { label: "Universidad", value: currentUser?.university, icon: Building2 },
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
      <section className="card p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand/10 text-3xl font-bold text-brand">
            {currentUser?.name?.slice(0, 1) || "D"}
          </div>
          <h1 className="mt-4 font-title text-3xl font-bold text-slate-900">
            {currentUser?.name}
          </h1>
          <p className="mt-2 text-sm text-slate-500">{currentUser?.role}</p>
        </div>
      </section>
      <section className="card p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
              Perfil del docente
            </p>
            <h2 className="mt-2 font-title text-2xl font-bold text-slate-900">
              Información institucional
            </h2>
          </div>
          <Link to="/app/perfil/editar" className="btn-primary gap-2">
            <PencilLine size={18} />
            Editar perfil
          </Link>
        </div>
        <div className="mt-6 grid gap-4">
          {rows.map((row) => {
            const Icon = row.icon;
            return (
              <div key={row.label} className="flex items-start gap-4 rounded-2xl bg-slate-50 px-4 py-4">
                <div className="rounded-2xl bg-white p-3 text-brand shadow-sm">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-sm text-slate-500">{row.label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">{row.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
