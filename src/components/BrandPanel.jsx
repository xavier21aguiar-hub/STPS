import { BookOpenCheck, GraduationCap, ShieldCheck } from "lucide-react";
import logo from "../assets/stps_logo.jpg";

const highlights = [
  {
    title: "Cursos con seguimiento",
    description: "Flujos guiados de registro, pago y constancias en una sola experiencia.",
    icon: BookOpenCheck,
  },
  {
    title: "Seguridad institucional",
    description: "Validaciones y confirmaciones para operaciones sensibles del docente.",
    icon: ShieldCheck,
  },
  {
    title: "Aprendizaje flexible",
    description: "Oferta presencial, en linea e hibrida con datos simulados y navegación real.",
    icon: GraduationCap,
  },
];

export function BrandPanel() {
  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-hero-mesh p-8 text-slate-800">
      <div className="absolute -right-16 top-10 h-44 w-44 rounded-full bg-brand/10 blur-3xl" />
      <div className="absolute bottom-0 left-8 h-32 w-32 rounded-full bg-success/10 blur-3xl" />
      <div className="relative space-y-8">
        <img src={logo} alt="Marca STPS" className="h-16 w-auto" />
        <div className="space-y-4">
          <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-brand">
            Sistema de capacitación
          </span>
          <h1 className="max-w-md text-3xl font-bold leading-tight text-slate-900 md:text-4xl">
            Cursos de capacitación para docentes universitarios
          </h1>
          <p className="max-w-xl text-sm leading-7 text-slate-600 md:text-base">
            Prototipo de alta fidelidad para gestionar inscripciones, pagos y
            constancias de la STPS con una experiencia clara, accesible y
            completamente navegable.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="glass-panel p-5">
                <div className="mb-3 inline-flex rounded-2xl bg-brand/10 p-3 text-brand">
                  <Icon size={20} />
                </div>
                <h2 className="font-title text-base font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
