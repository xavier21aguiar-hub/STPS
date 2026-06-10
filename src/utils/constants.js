import {
  BadgeHelp,
  CreditCard,
  FileBadge2,
  FileCheck2,
  LayoutDashboard,
  NotebookTabs,
  UserCircle2,
} from "lucide-react";

export const sidebarItems = [
  {
    label: "Menú principal",
    path: "/app",
    icon: LayoutDashboard,
  },
  {
    label: "Perfil",
    path: "/app/perfil",
    icon: UserCircle2,
  },
  {
    label: "Cursos disponibles",
    path: "/app/cursos",
    icon: NotebookTabs,
  },
  {
    label: "Mis inscripciones",
    path: "/app/mis-inscripciones",
    icon: FileBadge2,
  },
  {
    label: "Pagos",
    path: "/app/pagos",
    icon: CreditCard,
  },
  {
    label: "Constancias",
    path: "/app/constancias",
    icon: FileCheck2,
  },
  {
    label: "Ayuda",
    path: "/app/ayuda",
    icon: BadgeHelp,
  },
];

export const paymentMethods = [
  {
    id: "efectivo",
    title: "Efectivo",
    description: "Paga en ventanilla bancaria con tu referencia.",
  },
  {
    id: "transferencia",
    title: "Transferencia",
    description: "Realiza tu transferencia desde la banca en línea.",
  },
  {
    id: "debito",
    title: "Tarjeta de débito",
    description: "Registra un pago con tarjeta de débito institucional.",
  },
  {
    id: "credito",
    title: "Tarjeta de crédito",
    description: "Captura el folio del pago realizado con tarjeta.",
  },
];
