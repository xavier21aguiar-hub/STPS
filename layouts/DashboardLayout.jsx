import { useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { Modal } from "../components/Modal";
import { Sidebar } from "../components/Sidebar";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { useAppContext } from "../utils/app-context";

export function DashboardLayout() {
  const { isAuthenticated, logoutUser } = useAppContext();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  const navigate = useNavigate();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    logoutUser();
    setLogoutOpen(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((current) => !current)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onRequestLogout={() => setLogoutOpen(true)}
      />
      <div
        className={`min-h-screen transition-all duration-300 ${collapsed ? "lg:ml-24" : "lg:ml-80"}`}
      >
        <div className="space-y-6 p-4 md:p-6">
          <Header onOpenSidebar={() => setMobileOpen(true)} />
          <Breadcrumbs />
          <Outlet />
          <footer className="rounded-[2rem] bg-brand px-6 py-4 text-center text-sm text-white">
            Sistema de Inscripción a Cursos para Docentes | STPS
          </footer>
        </div>
      </div>
      <Modal
        open={logoutOpen}
        title="Cerrar sesión"
        description="¿Desea cerrar su sesión? Podrá volver a ingresar cuando lo necesite."
        onClose={() => setLogoutOpen(false)}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={handleLogout} className="btn-danger flex-1">
            Sí, salir
          </button>
          <button
            type="button"
            onClick={() => setLogoutOpen(false)}
            className="btn-secondary flex-1"
          >
            Cancelar
          </button>
        </div>
      </Modal>
    </div>
  );
}
