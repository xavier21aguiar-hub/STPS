import { useState } from "react";
import { KeyRound, LoaderCircle } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { wait } from "../utils/formatters";
import { validateLoginForm } from "../utils/validators";

export function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginUser } = useAppContext();
  const [values, setValues] = useState({
    email: location.state?.registeredEmail || "juan.perez@universidad.edu.mx",
    password: "Demo2026!",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateLoginForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setLoading(true);
    await wait(850);
    loginUser(values);
    setLoading(false);
    navigate("/app");
  };

  return (
    <div className="w-full max-w-lg space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Inicio de sesión
        </p>
        <h2 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Accede a tu cuenta
        </h2>
      </div>
      <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Credenciales demo:{" "}
        <span className="font-semibold">juan.perez@universidad.edu.mx / Demo2026!</span>
      </div>
      {loading ? <LoadingOverlay label="Validando credenciales..." /> : null}
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="label" htmlFor="email">
            Correo electrónico
          </label>
          <input id="email" name="email" type="email" className="input" value={values.email} onChange={handleChange} />
          {errors.email ? <p className="mt-1 text-sm text-danger">{errors.email}</p> : null}
        </div>
        <div>
          <label className="label" htmlFor="password">
            Contraseña
          </label>
          <input id="password" name="password" type="password" className="input" value={values.password} onChange={handleChange} />
          {errors.password ? <p className="mt-1 text-sm text-danger">{errors.password}</p> : null}
        </div>
        <button type="submit" className="btn-primary w-full gap-2" disabled={loading}>
          {loading ? <LoaderCircle size={18} className="animate-spin" /> : <KeyRound size={18} />}
          Ingresar
        </button>
      </form>
      <div className="flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/recuperar-contrasena" className="font-semibold text-brand">
          Recuperar contraseña
        </Link>
        <p>
          No tienes cuenta?{" "}
          <Link to="/registro" className="font-semibold text-brand">
            Registrate
          </Link>
        </p>
      </div>
    </div>
  );
}
