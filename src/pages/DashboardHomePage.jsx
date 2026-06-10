import {
  BadgeHelp,
  CreditCard,
  FileBadge2,
  GraduationCap,
  LayoutDashboard,
  UserCircle2,
} from "lucide-react";
import { DashboardCard } from "../components/DashboardCard";
import { formatDate } from "../utils/formatters";
import { useAppContext } from "../utils/app-context";

const cards = [
  {
    title: "Perfil",
    description: "Consulta y actualiza tus datos personales y universitarios.",
    icon: UserCircle2,
    to: "/app/perfil",
    accent: "bg-brand",
  },
  {
    title: "Cursos disponibles",
    description: "Explora la oferta vigente y comienza una nueva inscripción.",
    icon: GraduationCap,
    to: "/app/cursos",
    accent: "bg-sky-400",
  },
  {
    title: "Mis inscripciones",
    description: "Da seguimiento al estado de cada solicitud registrada.",
    icon: FileBadge2,
    to: "/app/mis-inscripciones",
    accent: "bg-success",
  },
  {
    title: "Pagos",
    description: "Registra tu pago y sube comprobantes de manera guiada.",
    icon: CreditCard,
    to: "/app/pagos",
    accent: "bg-amber-400",
  },
  {
    title: "Constancias",
    description: "Descarga tus constancias emitidas por curso aprobado.",
    icon: LayoutDashboard,
    to: "/app/constancias",
    accent: "bg-indigo-400",
  },
  {
    title: "Ayuda",
    description: "Encuentra preguntas frecuentes, manual y contacto.",
    icon: BadgeHelp,
    to: "/app/ayuda",
    accent: "bg-rose-400",
  },
];

export function DashboardHomePage() {
  const { enrollments, payments, notifications } = useAppContext();
  const nextEnrollment = enrollments[0];
  const latestPayment = payments[0];

  return (
    <div className="space-y-6">
      <section className="card overflow-hidden p-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
              Menú principal
            </span>
            <h1 className="font-title text-3xl font-bold text-slate-900 md:text-4xl">
              Gestiona tu capacitación docente desde un solo lugar
            </h1>
            <p className="max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              Navega por un flujo completo con seguimiento de cursos, pagos y
              constancias. Cada módulo utiliza datos mock persistidos en el
              navegador para mantener la experiencia consistente.
            </p>
          </div>
          <div className="grid gap-4 rounded-[2rem] bg-slate-50 p-5 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Solicitudes activas</p>
              <h3 className="mt-3 font-title text-3xl font-bold text-slate-900">
                {enrollments.length}
              </h3>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-sm">
              <p className="text-sm text-slate-500">Alertas pendientes</p>
              <h3 className="mt-3 font-title text-3xl font-bold text-slate-900">
                {notifications.length}
              </h3>
            </div>
            <div className="rounded-3xl bg-brand p-5 text-white shadow-sm md:col-span-2">
              <p className="text-sm text-white/75">Última actividad</p>
              <h3 className="mt-3 font-title text-xl font-bold">
                {latestPayment?.courseName || "Sin pagos recientes"}
              </h3>
              <p className="mt-2 text-sm text-white/80">
                Válidado el {formatDate(latestPayment?.createdAt)}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="card p-6">
          <p className="text-sm font-semibold text-brand">Próxima solicitud</p>
          <h2 className="mt-2 font-title text-2xl font-bold text-slate-900">
            {nextEnrollment?.courseName}
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Estado actual:{" "}
            <span className="font-semibold text-slate-700">{nextEnrollment?.status}</span>
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Fecha de registro: {formatDate(nextEnrollment?.date)}
          </p>
        </article>
        <article className="card p-6">
          <p className="text-sm font-semibold text-brand">Novedades</p>
          <div className="mt-4 space-y-3">
            {notifications.map((notification) => (
              <div key={notification.id} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                {notification.text}
              </div>
            ))}
          </div>
        </article>
      </section>
    </div>
  );
}
