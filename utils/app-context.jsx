import { createContext, useContext, useEffect, useMemo, useState } from "react";
import coursesSeed from "../data/courses.json";
import usersSeed from "../data/users.json";
import paymentsSeed from "../data/payments.json";
import enrollmentsSeed from "../data/enrollments.json";
import certificatesSeed from "../data/certificates.json";
import { persistState, loadStoredState } from "./storage";

const AppContext = createContext(null);

function cloneData(data) {
  return JSON.parse(JSON.stringify(data));
}

function buildInitialState() {
  return {
    users: cloneData(usersSeed),
    courses: cloneData(coursesSeed),
    payments: cloneData(paymentsSeed),
    enrollments: cloneData(enrollmentsSeed),
    certificates: cloneData(certificatesSeed),
    currentUser: cloneData(usersSeed[0]),
    isAuthenticated: false,
    lastPaymentId: paymentsSeed[0]?.id ?? null,
    notifications: [
      {
        id: "notif-1",
        text: "Tienes una cita presencial pendiente por confirmar.",
      },
      {
        id: "notif-2",
        text: "Hay nuevos cursos disponibles este mes.",
      },
    ],
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(() => loadStoredState(buildInitialState()));
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    persistState(state);
  }, [state]);

  const pushToast = (title, type = "success") => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, title, type }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3500);
  };

  const registerUser = (payload) => {
    const user = {
      id: `usr-${Date.now()}`,
      name: payload.name,
      rfc: payload.rfc,
      curp: payload.curp,
      email: payload.email,
      password: payload.password,
      university: payload.university || "Universidad no especificada",
      role: "Docente",
    };

    setState((current) => ({
      ...current,
      users: [user, ...current.users],
    }));
    pushToast("Tu cuenta fue creada correctamente.");
    return user;
  };

  const loginUser = ({ email, password }) => {
    const matchedUser =
      state.users.find(
        (user) =>
          user.email.toLowerCase() === email.toLowerCase() && user.password === password,
      ) ||
      state.users.find((user) => user.email.toLowerCase() === email.toLowerCase());

    const fallbackUser = matchedUser || {
      ...state.currentUser,
      email,
      name: state.currentUser?.name || "Docente STPS",
    };

    setState((current) => ({
      ...current,
      currentUser: fallbackUser,
      isAuthenticated: true,
    }));
    pushToast("Sesión iniciada correctamente.");
    return fallbackUser;
  };

  const logoutUser = () => {
    setState((current) => ({
      ...current,
      isAuthenticated: false,
    }));
    pushToast("Tu sesión se cerró correctamente.", "info");
  };

  const updateProfile = (updates) => {
    setState((current) => {
      const nextUser = { ...current.currentUser, ...updates };
      return {
        ...current,
        currentUser: nextUser,
        users: current.users.map((user) =>
          user.id === nextUser.id ? nextUser : user,
        ),
      };
    });
    pushToast("Perfil actualizado con éxito.");
  };

  const createEnrollment = (courseId) => {
    const course = state.courses.find((item) => item.id === courseId);

    if (!course) {
      return null;
    }

    const existing = state.enrollments.find((item) => item.courseId === courseId);

    if (existing) {
      pushToast("Ya cuentas con una solicitud para este curso.", "info");
      return existing;
    }

    const enrollment = {
      id: `enr-${Date.now()}`,
      courseId,
      courseName: course.name,
      status: "Pendiente",
      date: new Date().toISOString(),
      appointment: course.modality === "Presencial"
        ? {
            date: "2026-06-28",
            time: "11:30 a.m.",
            place: "Oficina STPS - Modulo de validacion presencial",
          }
        : null,
    };

    setState((current) => ({
      ...current,
      enrollments: [enrollment, ...current.enrollments],
    }));
    pushToast("Solicitud registrada correctamente.");
    return enrollment;
  };

  const confirmAttendance = (enrollmentId) => {
    setState((current) => ({
      ...current,
      enrollments: current.enrollments.map((item) =>
        item.id === enrollmentId ? { ...item, status: "Confirmada" } : item,
      ),
    }));
    pushToast("Asistencia confirmada. Tu inscripción esta en proceso.");
  };

  const registerPayment = (payload) => {
    const course = state.courses.find((item) => item.id === payload.courseId);
    const payment = {
      id: `pay-${Date.now()}`,
      courseId: payload.courseId,
      courseName: course?.name || payload.courseId,
      amount: Number(payload.amount),
      reference: payload.reference,
      method: payload.method,
      status: "Pendiente",
      receiptName: "",
      createdAt: new Date().toISOString(),
    };

    setState((current) => ({
      ...current,
      payments: [payment, ...current.payments],
      lastPaymentId: payment.id,
    }));
    pushToast("Pago registrado. Ahora sube tu comprobante.");
    return payment;
  };

  const uploadReceipt = ({ paymentId, receiptName }) => {
    setState((current) => ({
      ...current,
      payments: current.payments.map((item) =>
        item.id === paymentId
          ? { ...item, receiptName, status: "Validado" }
          : item,
      ),
      lastPaymentId: paymentId,
    }));
    pushToast("Comprobante cargado correctamente.");
  };

  const value = useMemo(
    () => ({
      ...state,
      toasts,
      registerUser,
      loginUser,
      logoutUser,
      updateProfile,
      createEnrollment,
      confirmAttendance,
      registerPayment,
      uploadReceipt,
      pushToast,
    }),
    [state, toasts],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext debe usarse dentro de AppProvider.");
  }

  return context;
}
