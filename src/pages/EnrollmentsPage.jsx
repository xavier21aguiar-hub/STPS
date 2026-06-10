import { Link } from "react-router-dom";
import { EmptyState } from "../components/EmptyState";
import { useAppContext } from "../utils/app-context";
import { formatDate, formatStatusClass } from "../utils/formatters";

export function EnrollmentsPage() {
  const { enrollments } = useAppContext();

  if (enrollments.length === 0) {
    return (
      <EmptyState
        title="Aun no tienes inscripciones"
        description="Cuando registres tu primer curso, aqui podras consultar su estado y acciones disponibles."
      />
    );
  }

  return (
    <section className="card overflow-hidden">
      <div className="hidden grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-500 md:grid">
        <span>Curso</span>
        <span>Estado</span>
        <span>Fecha</span>
        <span className="text-right">Acciones</span>
      </div>
      <div className="divide-y divide-slate-200">
        {enrollments.map((enrollment) => (
          <div
            key={enrollment.id}
            className="grid gap-3 px-6 py-5 md:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr] md:items-center"
          >
            <div>
              <h2 className="font-title text-lg font-bold text-slate-900">
                {enrollment.courseName}
              </h2>
              <p className="mt-1 text-sm text-slate-500 md:hidden">
                {formatDate(enrollment.date)}
              </p>
            </div>
            <div>
              <span className={formatStatusClass(enrollment.status)}>{enrollment.status}</span>
            </div>
            <p className="hidden text-sm text-slate-600 md:block">
              {formatDate(enrollment.date)}
            </p>
            <div className="flex justify-end">
              {enrollment.appointment ? (
                <Link
                  to={`/app/mis-inscripciones/${enrollment.id}/cita`}
                  className="btn-secondary"
                >
                  Ver detalle
                </Link>
              ) : (
                <Link to={`/app/cursos/${enrollment.courseId}`} className="btn-secondary">
                  Ver detalle
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-500">
        Nota: acude a tu cita presencial cuando la solicitud lo requiera para
        confirmar tu inscripcion.
      </div>
    </section>
  );
}
