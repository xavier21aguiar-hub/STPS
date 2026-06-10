# Prototipo STPS - Inscripcion de Cursos para Docentes

Frontend de alta fidelidad construido con React, Vite, React Router DOM, Tailwind CSS y Lucide React. Simula el flujo completo de registro, acceso, inscripcion, pagos, constancias y ayuda para docentes de la STPS usando solo datos mock.

## Tecnologias

- React 19
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React
- Fontsource Montserrat y Roboto

## Ejecucion

```bash
npm install
npm run dev
```

Build de produccion:

```bash
npm run build
npm run preview
```

## Estructura

```text
src/
├── assets/
├── components/
├── data/
├── layouts/
├── pages/
├── routes/
└── utils/
```

## Datos simulados

Los archivos JSON de `src/data/` contienen:

- `courses.json`
- `users.json`
- `payments.json`
- `enrollments.json`
- `certificates.json`

El estado se persiste en `localStorage` para mantener la navegacion funcional entre recargas.

## Flujo cubierto

- Inicio
- Registro de usuario
- Inicio de sesion
- Recuperacion de contrasena
- Dashboard con sidebar fija y colapsable
- Perfil y edicion de perfil
- Cursos disponibles y detalle
- Confirmacion modal de inscripcion
- Pantalla de inscripcion exitosa
- Mis inscripciones y cita presencial
- Pagos, registro, carga de comprobante y estado
- Constancias con descarga simulada
- Ayuda con FAQ y contacto
- Cierre de sesion con modal de confirmacion

## Notas

- No requiere backend ni base de datos.
- Todas las operaciones usan datos mock y estados locales.
- Incluye toasts, breadcrumbs, estados de carga, tooltips, mensajes de error y empty states.
