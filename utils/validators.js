const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegisterForm(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "Ingresa tu nombre completo.";
  if (!values.rfc.trim()) errors.rfc = "El RFC es obligatorio.";
  if (!values.curp.trim()) errors.curp = "La CURP es obligatoria.";
  if (!emailRegex.test(values.email)) errors.email = "Ingresa un correo válido.";
  if (values.password.length < 8) {
    errors.password = "La contraseña debe tener al menos 8 caracteres.";
  }
  if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "Las contraseñas no coinciden.";
  }
  if (!values.acceptTerms) {
    errors.acceptTerms = "Debes aceptar los términos para continuar.";
  }

  return errors;
}

export function validateLoginForm(values) {
  const errors = {};

  if (!emailRegex.test(values.email)) errors.email = "Ingresa un correo válido.";
  if (!values.password.trim()) errors.password = "Escribe tu contraseña.";

  return errors;
}

export function validateEmailOnly(email) {
  if (!emailRegex.test(email)) {
    return "Ingresa un correo electrónico válido.";
  }

  return "";
}

export function validateProfileForm(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = "El nombre es obligatorio.";
  if (!values.rfc.trim()) errors.rfc = "El RFC es obligatorio.";
  if (!values.curp.trim()) errors.curp = "La CURP es obligatoria.";
  if (!emailRegex.test(values.email)) errors.email = "Ingresa un correo válido.";
  if (!values.university.trim()) {
    errors.university = "Indica tu universidad.";
  }

  return errors;
}
