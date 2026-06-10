import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export function EnrollmentSuccessPage() {
  return (
    <section className="card mx-auto max-w-3xl p-10 text-center">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-success">
        <CheckCircle2 size={42} />
      </div>
      <h1 className="mt-6 font-title text-4xl font-bold text-slate-900">
        Solicitud registrada correctamente
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 md:text-base">
        Tu inscripción ha sido registrada en el prototipo. Puedes continuar al
        menú o revisar el seguimiento en la sección Mis Inscripciones.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Link to="/app" className="btn-primary">
          Continuar
        </Link>
        <Link to="/app/mis-inscripciones" className="btn-secondary">
          Ver mis inscripciones
        </Link>
      </div>
    </section>
  );
}
