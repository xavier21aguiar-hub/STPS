import { ArrowRight, Banknote, Building2, CreditCard, Landmark } from "lucide-react";
import { Link } from "react-router-dom";
import { Tooltip } from "../components/Tooltip";
import { paymentMethods } from "../utils/constants";
import { formatCurrency, formatStatusClass } from "../utils/formatters";
import { useAppContext } from "../utils/app-context";

const icons = {
  efectivo: Banknote,
  transferencia: Landmark,
  debito: CreditCard,
  credito: Building2,
};

export function PaymentsPage() {
  const { payments } = useAppContext();

  return (
    <div className="space-y-6">
      <section className="card p-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Pagos
        </p>
        <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Selecciona el método de pago
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
          Elige una modalidad para continuar con el flujo de registro de pago y
          carga de comprobante.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {paymentMethods.map((method) => {
            const Icon = icons[method.id];
            return (
              <Link
                key={method.id}
                to={`/app/pagos/registrar?method=${method.id}`}
                className="group rounded-[2rem] border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-brand hover:shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-slate-100 p-3 text-brand">
                    <Icon size={22} />
                  </div>
                  <ArrowRight size={18} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-brand" />
                </div>
                <h2 className="mt-4 font-title text-xl font-bold text-slate-900">
                  {method.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {method.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <h2 className="font-title text-xl font-bold text-slate-900">Pagos recientes</h2>
          <Tooltip text="Los pagos se mantienen en localStorage para conservar el flujo">
            <div className="rounded-full bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
              Datos mock persistidos
            </div>
          </Tooltip>
        </div>
        <div className="divide-y divide-slate-200">
          {payments.map((payment) => (
            <div key={payment.id} className="grid gap-3 px-6 py-5 md:grid-cols-[1.1fr_0.8fr_0.8fr_0.7fr] md:items-center">
              <div>
                <h3 className="font-title text-lg font-bold text-slate-900">
                  {payment.courseName}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{payment.method}</p>
              </div>
              <p className="text-sm text-slate-600">{formatCurrency(payment.amount)}</p>
              <p className="text-sm text-slate-600">{payment.reference}</p>
              <div className="flex justify-end">
                <span className={formatStatusClass(payment.status)}>{payment.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
