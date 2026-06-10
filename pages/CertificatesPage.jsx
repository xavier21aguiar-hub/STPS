import { FileDown } from "lucide-react";
import { useAppContext } from "../utils/app-context";
import { createPdfDownload, formatDate } from "../utils/formatters";

export function CertificatesPage() {
  const { certificates, currentUser, pushToast } = useAppContext();

  const handleDownload = (certificate) => {
    createPdfDownload(
      `${certificate.courseName.replace(/\s+/g, "-").toLowerCase()}.pdf`,
      `Constancia simulada para ${currentUser?.name} del curso ${certificate.courseName}.`,
    );
    pushToast("Descarga simulada iniciada.", "info");
  };

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-slate-200 px-6 py-5">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Constancias
        </p>
        <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Cursos aprobados
        </h1>
      </div>
      <div className="divide-y divide-slate-200">
        {certificates.map((certificate) => (
          <div
            key={certificate.id}
            className="grid gap-3 px-6 py-5 md:grid-cols-[1.4fr_0.8fr_0.8fr] md:items-center"
          >
            <div>
              <h2 className="font-title text-lg font-bold text-slate-900">
                {certificate.courseName}
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              {formatDate(certificate.completedAt)}
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                className="btn-secondary gap-2"
                onClick={() => handleDownload(certificate)}
              >
                <FileDown size={18} />
                Descargar PDF
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-500">
        Las constancias estaran disponibles 5 días hábiles después de finalizar
        cada curso.
      </div>
    </section>
  );
}
