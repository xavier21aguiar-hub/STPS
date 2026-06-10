import { useEffect, useMemo, useState } from "react";
import { CalendarRange, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/EmptyState";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { Tooltip } from "../components/Tooltip";
import { formatDate } from "../utils/formatters";
import { useAppContext } from "../utils/app-context";

export function CoursesPage() {
  const { courses } = useAppContext();
  const [search, setSearch] = useState("");
  const [modality, setModality] = useState("Todas");
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timeout = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(timeout);
  }, [search, modality, date]);

  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = course.name.toLowerCase().includes(search.toLowerCase());
      const matchesModality =
        modality === "Todas" ? true : course.modality === modality;
      const matchesDate = date ? course.date === date : true;
      return matchesSearch && matchesModality && matchesDate;
    });
  }, [courses, date, modality, search]);

  const modalities = ["Todas", ...new Set(courses.map((course) => course.modality))];

  return (
    <section className="space-y-6">
      <div className="card p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
          <div className="flex-1">
            <label className="label" htmlFor="course-search">
              Buscar curso
            </label>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                id="course-search"
                className="input pl-11"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Escribe el nombre del curso..."
              />
            </div>
          </div>
          <div className="w-full lg:max-w-xs">
            <label className="label" htmlFor="modality">
              Modalidad
            </label>
            <select
              id="modality"
              className="input"
              value={modality}
              onChange={(event) => setModality(event.target.value)}
            >
              {modalities.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </div>
          <div className="w-full lg:max-w-xs">
            <label className="label" htmlFor="date">
              Fecha
            </label>
            <input
              id="date"
              type="date"
              className="input"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm text-slate-500">
          <Tooltip text="Filtra por modalidad o fecha para afinar resultados">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
              <SlidersHorizontal size={16} />
              Filtros disponibles
            </div>
          </Tooltip>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2">
            <CalendarRange size={16} />
            {filtered.length} cursos encontrados
          </div>
        </div>
      </div>

      {loading ? <LoadingOverlay label="Actualizando cursos..." /> : null}

      {filtered.length === 0 ? (
        <EmptyState
          title="No encontramos cursos con esos filtros"
          description="Prueba con otra modalidad o limpia la fecha para volver a ver la oferta disponible."
        />
      ) : (
        <div className="card overflow-hidden">
          <div className="hidden grid-cols-[1.4fr_0.8fr_0.6fr_0.7fr_0.7fr] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 text-sm font-semibold text-slate-500 md:grid">
            <span>Curso</span>
            <span>Fecha</span>
            <span>Cupos</span>
            <span>Modalidad</span>
            <span className="text-right">Acciones</span>
          </div>
          <div className="divide-y divide-slate-200">
            {filtered.map((course) => (
              <div
                key={course.id}
                className="grid gap-3 px-6 py-5 md:grid-cols-[1.4fr_0.8fr_0.6fr_0.7fr_0.7fr] md:items-center"
              >
                <div>
                  <h3 className="font-title text-lg font-bold text-slate-900">
                    {course.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 md:hidden">
                    {course.modality} | {formatDate(course.date)}
                  </p>
                </div>
                <p className="hidden text-sm text-slate-600 md:block">
                  {formatDate(course.date)}
                </p>
                <p className="hidden text-sm text-slate-600 md:block">{course.seats}</p>
                <p className="hidden text-sm text-slate-600 md:block">{course.modality}</p>
                <div className="flex justify-end">
                  <Link to={`/app/cursos/${course.id}`} className="btn-secondary">
                    Ver detalle
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
