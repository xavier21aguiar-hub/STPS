export function Modal({ open, title, description, children, onClose }) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4">
      <div className="w-full max-w-lg rounded-[2rem] bg-white p-8 shadow-2xl">
        <h2 className="font-title text-2xl font-bold text-slate-900">{title}</h2>
        {description ? (
          <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
        ) : null}
        <div className="mt-6">{children}</div>
        <button
          type="button"
          onClick={onClose}
          className="sr-only"
          aria-label="Cerrar modal"
        />
      </div>
    </div>
  );
}
