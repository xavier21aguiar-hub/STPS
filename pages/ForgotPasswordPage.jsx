import { useState } from "react";
import { LoaderCircle, MailCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { wait } from "../utils/formatters";
import { validateEmailOnly } from "../utils/validators";

export function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateEmailOnly(email);
    setError(validation);
    setSuccess("");

    if (validation) {
      return;
    }

    setLoading(true);
    await wait(900);
    setLoading(false);
    setSuccess("Se ha enviado un enlace de recuperación.");
  };

  return (
    <div className="w-full max-w-lg space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Recuperar contraseña
        </p>
        <h2 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Reestablece tu acceso
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Ingresa tu correo electrónico y te enviaremos un enlace simulado para
          restablecer tu contraseña.
        </p>
      </div>
      {loading ? <LoadingOverlay label="Enviando enlace..." /> : null}
      {success ? (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
          {success}
        </div>
      ) : null}
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="label" htmlFor="email">
            Correo electrónico
          </label>
          <input
            id="email"
            type="email"
            className="input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="ejemplo@correo.com"
          />
          {error ? <p className="mt-1 text-sm text-danger">{error}</p> : null}
        </div>
        <button type="submit" className="btn-primary w-full gap-2" disabled={loading}>
          {loading ? <LoaderCircle size={18} className="animate-spin" /> : <MailCheck size={18} />}
          Enviar enlace
        </button>
      </form>
      <Link to="/login" className="text-sm font-semibold text-brand">
        Volver al inicio de sesión
      </Link>
    </div>
  );
}
