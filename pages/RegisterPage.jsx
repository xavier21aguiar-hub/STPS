import { useMemo, useState } from "react";
import { ArrowLeft, LoaderCircle } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { wait } from "../utils/formatters";
import { validateRegisterForm } from "../utils/validators";

const initialValues = {
  name: "",
  rfc: "",
  curp: "",
  email: "",
  password: "",
  confirmPassword: "",
  university: "",
  acceptTerms: false,
};

export function RegisterPage() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { registerUser } = useAppContext();
  const navigate = useNavigate();

  const hasErrors = useMemo(() => Object.keys(errors).length > 0, [errors]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateRegisterForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setLoading(true);
    await wait(900);
    const user = registerUser(values);
    setLoading(false);
    navigate("/login", {
      state: {
        registeredEmail: user.email,
      },
    });
  };

  return (
    <div className="w-full max-w-xl space-y-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Registro de usuario
        </p>
        <h2 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Crea tu cuenta
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          Completa tus datos institucionales para simular el alta en el sistema.
        </p>
      </div>
      {loading ? <LoadingOverlay label="Creando cuenta..." /> : null}
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <div>
          <label className="label" htmlFor="name">
            Nombre completo
          </label>
          <input id="name" name="name" className="input" value={values.name} onChange={handleChange} />
          {errors.name ? <p className="mt-1 text-sm text-danger">{errors.name}</p> : null}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="rfc">
              RFC
            </label>
            <input id="rfc" name="rfc" className="input" value={values.rfc} onChange={handleChange} />
            {errors.rfc ? <p className="mt-1 text-sm text-danger">{errors.rfc}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor="curp">
              CURP
            </label>
            <input id="curp" name="curp" className="input" value={values.curp} onChange={handleChange} />
            {errors.curp ? <p className="mt-1 text-sm text-danger">{errors.curp}</p> : null}
          </div>
        </div>
        <div>
          <label className="label" htmlFor="email">
            Correo electrónico
          </label>
          <input id="email" name="email" type="email" className="input" value={values.email} onChange={handleChange} />
          {errors.email ? <p className="mt-1 text-sm text-danger">{errors.email}</p> : null}
        </div>
        <div>
          <label className="label" htmlFor="university">
            Universidad
          </label>
          <input id="university" name="university" className="input" value={values.university} onChange={handleChange} placeholder="Universidad Publica Ejemplo" />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="label" htmlFor="password">
              Contraseña
            </label>
            <input id="password" name="password" type="password" className="input" value={values.password} onChange={handleChange} />
            {errors.password ? <p className="mt-1 text-sm text-danger">{errors.password}</p> : null}
          </div>
          <div>
            <label className="label" htmlFor="confirmPassword">
              Confirmar contraseña
            </label>
            <input id="confirmPassword" name="confirmPassword" type="password" className="input" value={values.confirmPassword} onChange={handleChange} />
            {errors.confirmPassword ? (
              <p className="mt-1 text-sm text-danger">{errors.confirmPassword}</p>
            ) : null}
          </div>
        </div>
        <label className="flex items-start gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
          <input
            type="checkbox"
            name="acceptTerms"
            checked={values.acceptTerms}
            onChange={handleChange}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-brand"
          />
          <span>
            Acepto los términos y condiciones para el uso del prototipo.
          </span>
        </label>
        {errors.acceptTerms ? (
          <p className="text-sm text-danger">{errors.acceptTerms}</p>
        ) : null}
        {hasErrors ? (
          <div className="rounded-2xl border border-danger/20 bg-danger/5 px-4 py-3 text-sm text-danger">
            Revisa los campos marcados para continuar con el registro.
          </div>
        ) : null}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn-success flex-1 gap-2" disabled={loading}>
            {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
            Registrarse
          </button>
          <Link to="/" className="btn-secondary flex-1 gap-2">
            <ArrowLeft size={18} />
            Volver
          </Link>
        </div>
      </form>
      <p className="text-sm text-slate-500">
        Ya tienes cuenta?{" "}
        <Link to="/login" className="font-semibold text-brand">
          Iniciar sesión
        </Link>
      </p>
    </div>
  );
}
