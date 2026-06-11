import { useState } from "react";
import { ChevronDown, Headset, Mail, Phone, ShieldQuestion } from "lucide-react";

const faq = [
  {
    title: "Cómo me inscribo a un curso?",
    body: "Ingresa al módulo Cursos Disponibles, selecciona un curso y confirma la inscripción desde el detalle.",
  },
  {
    title: "Qué hago si mi pago no aparece validado?",
    body: "Registra de nuevo tu referencia y vuelve a cargar el comprobante. El prototipo mostrara el cambio de estado inmediatamente.",
  },
  {
    title: "Dónde descargo mis constancias?",
    body: "En la sección Constancias podras simular la descarga PDF de cada curso aprobado.",
  },
];

export function HelpPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-6">
      <section className="card p-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Ayuda
        </p>
        <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Recursos de apoyo
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          Consulta respuestas rápidas, manual de usuario y canales de contacto
          pensados para docentes universitarios.
        </p>
      </section>

      <section className="card divide-y divide-slate-200 overflow-hidden">
        {faq.map((item, index) => (
          <div key={item.title} className="px-6 py-5">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left"
              onClick={() => setOpenIndex(index === openIndex ? -1 : index)}
            >
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-slate-100 p-3 text-brand">
                  <ShieldQuestion size={18} />
                </div>
                <span className="font-title text-lg font-bold text-slate-900">
                  {item.title}
                </span>
              </div>
              <ChevronDown
                size={18}
                className={`transition ${index === openIndex ? "rotate-180 text-brand" : "text-slate-400"}`}
              />
            </button>
            {index === openIndex ? (
              <p className="mt-4 text-sm leading-7 text-slate-500">{item.body}</p>
            ) : null}
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="card p-6">
          <div className="mb-4 inline-flex rounded-2xl bg-brand/10 p-3 text-brand">
            <Headset size={20} />
          </div>
          <h2 className="font-title text-2xl font-bold text-slate-900">
            Manual de usuario
          </h2>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            Este prototipo incluye un flujo completo de registro, inscripción y
            pagos. Recorre cada módulo desde el sidebar para validar la
            experiencia final.
          </p>
        </article>
        <article className="card p-6">
          <h2 className="font-title text-2xl font-bold text-slate-900">Contacto</h2>
          <div className="mt-5 space-y-4 text-sm text-slate-600">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
              <Phone size={18} className="text-brand" />
              Tel. 55 1234 5678
            </div>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
              <Mail size={18} className="text-brand" />
              soporte@stps.gob.mx
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
