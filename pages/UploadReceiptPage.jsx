import { useMemo, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { LoadingOverlay } from "../components/LoadingOverlay";
import { UploadDropzone } from "../components/UploadDropzone";
import { useAppContext } from "../utils/app-context";
import { wait } from "../utils/formatters";

const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];

export function UploadReceiptPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { payments, lastPaymentId, uploadReceipt } = useAppContext();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const paymentId = location.state?.paymentId || lastPaymentId;
  const payment = useMemo(
    () => payments.find((item) => item.id === paymentId),
    [paymentId, payments],
  );

  const handleFileSelect = (nextFile) => {
    setError("");

    if (nextFile.size > 5 * 1024 * 1024) {
      setError("El archivo excede el tamaño máximo de 5MB.");
      return;
    }

    if (!allowedTypes.includes(nextFile.type)) {
      setError("Solo se aceptan archivos PDF, JPG o PNG.");
      return;
    }

    setFile(nextFile);
  };

  const handleSubmit = async () => {
    if (!file || !payment) {
      setError("Selecciona un comprobante válido antes de continuar.");
      return;
    }

    setLoading(true);
    await wait(900);
    uploadReceipt({
      paymentId: payment.id,
      receiptName: file.name,
    });
    setLoading(false);
    navigate("/app/pagos/estado");
  };

  return (
    <section className="card max-w-4xl p-8">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand">
        Subir comprobante
      </p>
      <h1 className="mt-2 font-title text-3xl font-bold text-slate-900">
        Carga tu comprobante de pago
      </h1>
      {payment ? (
        <p className="mt-2 text-sm text-slate-500">
          Pago asociado: <span className="font-semibold">{payment.courseName}</span>
        </p>
      ) : null}
      {loading ? <div className="mt-6"><LoadingOverlay label="Subiendo comprobante..." /></div> : null}
      <div className="mt-6">
        <UploadDropzone
          fileName={file?.name}
          error={error}
          onFileSelect={handleFileSelect}
        />
      </div>
      <button
        type="button"
        className="btn-primary mt-6 gap-2"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? <LoaderCircle size={18} className="animate-spin" /> : null}
        Cargar comprobante
      </button>
    </section>
  );
}
