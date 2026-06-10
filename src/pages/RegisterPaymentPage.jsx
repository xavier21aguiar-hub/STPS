import { useMemo, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { formatCurrency, wait } from "../utils/formatters";

export function RegisterPaymentPage() {
  const { courses, registerPayment } = useAppContext();
  const [searchParams] = useSearchParams();
  const selectedMethod = searchParams.get("method") || "transferencia";
  const [values, setValues] = useState({
    courseId: courses[0]?.id || "",
    amount: courses[0]?.fee || 0,
    reference: "",
    method: selectedMethod,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const selectedCourse = useMemo(
    () => courses.find((course) => course.id === values.courseId),
    [courses, values.courseId],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((current) => {
      if (name === "courseId") {
        const nextCourse = courses.find((course) => course.id === value);
        return {
          ...current,
          courseId: value,
          amount: nextCourse?.fee || 0,
        };
      }

      return {
        ...current,
        [name]: value,
      };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!values.courseId) nextErrors.courseId = "Selecciona un curso.";
    if (!values.amount) nextErrors.amount = "Indica el monto.";
    if (!values.reference.trim()) nextErrors.reference = "Captura la referencia.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);
    await wait(900);
    const payment = registerPayment(values);
    setLoading(false);
    navigate("/app/pagos/comprobante", {
      state: { paymentId: payment.id },
    });
  };

  return (
    <section className="card max-w-4xl p-8">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
        Registrar pago
      </p>
      <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
        Captura los datos de tu pago
      </h1>
      {loading ? <div className="mt-6"><LoadingOverlay label="Registrando pago..." /></div> : null}
      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="label" htmlFor="courseId">
            Curso
          </label>
          <select id="courseId" name="courseId" className="input" value={values.courseId} onChange={handleChange}>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </select>
          {errors.courseId ? <p className="mt-1 text-sm text-danger">{errors.courseId}</p> : null}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="amount">
              Monto
            </label>
            <input id="amount" name="amount" type="number" className="input" value={values.amount} onChange={handleChange} />
            {errors.amount ? <p className="mt-1 text-sm text-danger">{errors.amount}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor="reference">
              Referencia / folio
            </label>
            <input id="reference" name="reference" className="input" value={values.reference} onChange={handleChange} placeholder="1254567890" />
            {errors.reference ? (
              <p className="mt-1 text-sm text-danger">{errors.reference}</p>
            ) : null}
          </div>
        </div>
        <div className="rounded-3xl bg-slate-50 p-5 text-sm text-slate-600">
          <p>
            Método seleccionado: <span className="font-semibold">{values.method}</span>
          </p>
          <p className="mt-2">
            Monto sugerido del curso:{" "}
            <span className="font-semibold">{formatCurrency(selectedCourse?.fee)}</span>
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn-success flex-1 gap-2" disabled={loading}>
            {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
            Registrar pago
          </button>
          <button type="button" className="btn-secondary flex-1" onClick={() => navigate("/app/pagos")}>
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
