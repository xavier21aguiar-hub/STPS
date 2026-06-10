import { useState } from "react";
import { FileUp, FileWarning } from "lucide-react";

export function UploadDropzone({ fileName, error, onFileSelect }) {
  const [dragging, setDragging] = useState(false);

  const handleChange = (event) => {
    const [file] = event.target.files || [];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <label
      className={`flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border border-dashed px-6 py-12 text-center transition ${
        dragging
          ? "border-brand bg-brand/5"
          : "border-slate-300 bg-slate-50 hover:border-brand hover:bg-brand/5"
      }`}
      onDragOver={(event) => {
        event.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        const [file] = event.dataTransfer.files || [];
        if (file) {
          onFileSelect(file);
        }
      }}
    >
      <input
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="sr-only"
        onChange={handleChange}
      />
      <div className="rounded-2xl bg-white p-4 text-brand shadow-sm">
        <FileUp size={26} />
      </div>
      <h3 className="mt-4 font-title text-lg font-bold text-slate-900">
        Arrastra tu archivo aqui
      </h3>
      <p className="mt-2 text-sm leading-6 text-slate-500">
        O selecciona desde tu dispositivo. Formatos permitidos: PDF, JPG y PNG.
      </p>
      <p className="mt-1 text-xs text-slate-400">Tamaño máximo: 5MB.</p>
      {fileName ? (
        <div className="mt-4 rounded-2xl bg-emerald-100 px-4 py-2 text-sm font-medium text-emerald-700">
          Archivo seleccionado: {fileName}
        </div>
      ) : null}
      {error ? (
        <div className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-rose-100 px-4 py-2 text-sm font-medium text-rose-700">
          <FileWarning size={16} />
          {error}
        </div>
      ) : null}
    </label>
  );
}
