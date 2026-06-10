import { ChevronRight, House } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "../utils/app-context";

const labels = {
  app: "Menú principal",
  perfil: "Perfil",
  editar: "Editar perfil",
  cursos: "Cursos disponibles",
  "mis-inscripciones": "Mis inscripciones",
  cita: "Cita presencial",
  pagos: "Pagos",
  registrar: "Registrar pago",
  comprobante: "Subir comprobante",
  estado: "Estado de pago",
  exito: "Inscripción exitosa",
  constancias: "Constancias",
  ayuda: "Ayuda",
};

export function Breadcrumbs() {
  const location = useLocation();
  const { courses, enrollments } = useAppContext();
  const segments = location.pathname.split("/").filter(Boolean);
  const crumbs = [];

  segments.forEach((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    let label = labels[segment] || segment;

    if (segments[index - 1] === "cursos") {
      label = courses.find((course) => course.id === segment)?.name || "Detalle";
    }

    if (segments[index - 1] === "mis-inscripciones" && segment !== "cita") {
      label =
        enrollments.find((enrollment) => enrollment.id === segment)?.courseName ||
        "Detalle";
    }

    crumbs.push({ label, path });
  });

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-slate-500">
      <Link
        to="/app"
        className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 font-medium text-slate-600 shadow-sm transition hover:text-brand"
      >
        <House size={16} />
        Inicio
      </Link>
      {crumbs.slice(1).map((crumb, index) => (
        <div key={crumb.path} className="flex items-center gap-2">
          <ChevronRight size={16} className="text-slate-400" />
          {index === crumbs.slice(1).length - 1 ? (
            <span className="font-medium text-slate-700">{crumb.label}</span>
          ) : (
            <Link to={crumb.path} className="transition hover:text-brand">
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
