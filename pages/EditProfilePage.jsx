import { useState } from "react";
import { LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { useAppContext } from "../utils/app-context";
import { wait } from "../utils/formatters";
import { validateProfileForm } from "../utils/validators";

export function EditProfilePage() {
  const { currentUser, updateProfile } = useAppContext();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: currentUser?.name || "",
    rfc: currentUser?.rfc || "",
    curp: currentUser?.curp || "",
    email: currentUser?.email || "",
    university: currentUser?.university || "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateProfileForm(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setLoading(true);
    await wait(850);
    updateProfile(values);
    setLoading(false);
    navigate("/app/perfil");
  };

  return (
    <section className="card max-w-4xl p-8">
      <div className="mb-6">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
          Editar perfil
        </p>
        <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
          Actualiza tu información
        </h1>
      </div>
      {loading ? <LoadingOverlay label="Guardando cambios..." /> : null}
      <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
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
        <div className="grid gap-4 md:grid-cols-2">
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
            <input id="university" name="university" className="input" value={values.university} onChange={handleChange} />
            {errors.university ? (
              <p className="mt-1 text-sm text-danger">{errors.university}</p>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="submit" className="btn-success flex-1 gap-2" disabled={loading}>
            {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
            Guardar
          </button>
          <button
            type="button"
            className="btn-secondary flex-1"
            onClick={() => navigate("/app/perfil")}
          >
            Cancelar
          </button>
        </div>
      </form>
    </section>
  );
}
