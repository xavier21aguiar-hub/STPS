import { Outlet } from "react-router-dom";
import { BrandPanel } from "../components/BrandPanel";

export function AuthLayout() {
  return (
    <main className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto flex min-h-[calc(100vh-2rem)] max-w-7xl flex-col gap-6">
        <div className="grid flex-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <BrandPanel />
          <section className="card flex items-center justify-center p-6 md:p-10">
            <Outlet />
          </section>
        </div>
        <footer className="rounded-[2rem] bg-brand px-6 py-4 text-center text-sm text-white">
          Sistema de Inscripción a Cursos para Docentes | STPS
        </footer>
      </div>
    </main>
  );
}
