import { ArrowRight, LogIn, UserPlus } from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div className="w-full max-w-xl space-y-8">
      <div className="space-y-4">
        <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          STPS | Plataforma docente
        </span>
        <h2 className="font-title text-4xl font-bold text-slate-900">
          Inscripción de cursos de capacitación
        </h2>
        <p className="text-base leading-7 text-slate-600">
          Accede a un recorrido completo para registrarte, consultar la oferta
          académica, confirmar tus pagos y descargar constancias sin depender de
          backend.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/login" className="btn-primary gap-2">
          <LogIn size={18} />
          Iniciar sesión
        </Link>
        <Link to="/registro" className="btn-success gap-2">
          <UserPlus size={18} />
          Registrarse
        </Link>
      </div>
      <div className="card space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">Flujo principal</p>
            <h3 className="font-title text-xl font-bold text-slate-900">
              De la cuenta a la constancia
            </h3>
          </div>
          <ArrowRight className="text-brand" size={22} />
        </div>
        <div className="grid gap-3 text-sm text-slate-600">
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            1. Registro y acceso con validaciones amigables.
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            2. Exploración de cursos con filtros por modalidad y fecha.
          </div>
          <div className="rounded-2xl bg-slate-50 px-4 py-3">
            3. Pago, comprobante, seguimiento de inscripción y descarga de
            constancias.
          </div>
        </div>
      </div>
    </div>
  );
}
