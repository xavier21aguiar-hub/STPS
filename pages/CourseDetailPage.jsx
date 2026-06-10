import { useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  GraduationCap,
  LoaderCircle,
  MapPinned,
  Users,
} from "lucide-react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import { Modal } from "../components/Modal";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { formatDate, formatCurrency, wait } from "../utils/formatters";

export function CourseDetailPage() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const { courses, enrollments, createEnrollment } = useAppContext();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const course = useMemo(
    () => courses.find((item) => item.id === courseId),
    [courseId, courses],
  );

  const alreadyEnrolled = enrollments.some((item) => item.courseId === courseId);

  if (!course) {
    return <Navigate to="/app/cursos" replace />;
  }

  const handleConfirm = async () => {
    setLoading(true);
    await wait(900);
    createEnrollment(course.id);
    setLoading(false);
    navigate(`/app/cursos/${course.id}/exito`);
  };

  return (
    <section className="space-y-6">
      <Link to="/app/cursos" className="text-sm font-semibold text-brand">
        Volver a cursos
      </Link>
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <article className="card p-8">
          <span className="inline-flex rounded-full bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Detalle del curso
          </span>
          <h1 className="mt-4 font-title text-4xl font-bold text-slate-900">
            {course.name}
          </h1>
          <p className="mt-4 text-sm leading-7 text-slate-600 md:text-base">
            {course.description}
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Instructor</p>
              <p className="mt-2 font-semibold text-slate-800">{course.instructor}</p>
            </div>
            <div className="rounded-3xl bg-slate-50 p-5">
              <p className="text-sm text-slate-500">Costo referencial</p>
              <p className="mt-2 font-semibold text-slate-800">
                {formatCurrency(course.fee)}
              </p>
            </div>
          </div>
        </article>
        <aside className="card space-y-4 p-8">
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <CalendarDays size={18} className="text-brand" />
            Fecha de inicio: {formatDate(course.date)}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <Clock3 size={18} className="text-brand" />
            Duración: {course.duration}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <GraduationCap size={18} className="text-brand" />
            Modalidad: {course.modality}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <Users size={18} className="text-brand" />
            Cupos disponibles: {course.seats}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-4 text-sm text-slate-700">
            <MapPinned size={18} className="text-brand" />
            Seguimiento con confirmación y constancia simulada
          </div>
          {loading ? <LoadingOverlay label="Registrando solicitud..." /> : null}
          <button
            type="button"
            className="btn-success w-full"
            onClick={() => setOpen(true)}
            disabled={alreadyEnrolled || loading}
          >
            {alreadyEnrolled ? "Ya inscrito" : "Inscribirme"}
          </button>
          {alreadyEnrolled ? (
            <p className="text-sm text-slate-500">
              Ya existe una solicitud registrada para este curso.
            </p>
          ) : null}
        </aside>
      </div>
      <Modal
        open={open}
        title="Confirmacion de inscripcion"
        description={`Desea inscribirse a este curso? "${course.name}" quedara registrado en Mis Inscripciones.`}
        onClose={() => setOpen(false)}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            className="btn-success flex-1 gap-2"
            onClick={handleConfirm}
            disabled={loading}
          >
            {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
            Confirmar
          </button>
          <button type="button" className="btn-secondary flex-1" onClick={() => setOpen(false)}>
            Cancelar
          </button>
        </div>
      </Modal>
    </section>
  );
}
