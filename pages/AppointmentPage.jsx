import { Calendar, Clock3, LoaderCircle, MapPin } from "lucide-react";
import { Navigate, useParams } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { wait } from "../utils/formatters";
import { useState } from "react";

export function AppointmentPage() {
  const { enrollmentId } = useParams();
  const { enrollments, confirmAttendance } = useAppContext();
  const [loading, setLoading] = useState(false);
  const enrollment = enrollments.find((item) => item.id === enrollmentId);

  if (!enrollment?.appointment) {
    return <Navigate to="/app/mis-inscripciones" replace />;
  }

  const handleConfirm = async () => {
    setLoading(true);
    await wait(850);
    confirmAttendance(enrollment.id);
    setLoading(false);
  };

  return (
    <section className="card max-w-4xl p-8">
      <p className="text-sm font-semibold text-brand">Curso: {enrollment.courseName}</p>
      <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
        Cita presencial
      </h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl bg-slate-50 p-5">
          <div className="mb-3 inline-flex rounded-2xl bg-white p-3 text-brand shadow-sm">
            <Calendar size={18} />
          </div>
          <p className="text-sm text-slate-500">Fecha</p>
          <p className="mt-2 font-semibold text-slate-800">
            {enrollment.appointment.date}
          </p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5">
          <div className="mb-3 inline-flex rounded-2xl bg-white p-3 text-brand shadow-sm">
            <Clock3 size={18} />
          </div>
          <p className="text-sm text-slate-500">Hora</p>
          <p className="mt-2 font-semibold text-slate-800">
            {enrollment.appointment.time}
          </p>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5">
          <div className="mb-3 inline-flex rounded-2xl bg-white p-3 text-brand shadow-sm">
            <MapPin size={18} />
          </div>
          <p className="text-sm text-slate-500">Lugar</p>
          <p className="mt-2 font-semibold text-slate-800">
            {enrollment.appointment.place}
          </p>
        </div>
      </div>
      <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-700">
        Importante: presenta original y copia de tu identificación para concluir
        la validación presencial.
      </div>
      {loading ? <div className="mt-6"><LoadingOverlay label="Confirmando asistencia..." /></div> : null}
      <button
        type="button"
        className="btn-success mt-6 gap-2"
        onClick={handleConfirm}
        disabled={loading}
      >
        {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
        Confirmar asistencia
      </button>
    </section>
  );
}
