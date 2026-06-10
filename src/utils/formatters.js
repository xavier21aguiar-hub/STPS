export function formatDate(dateValue) {
  if (!dateValue) {
    return "--";
  }

  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateValue));
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(Number(amount || 0));
}

export function formatStatusClass(status) {
  const normalized = status?.toLowerCase();

  if (normalized === "confirmada" || normalized === "validado") {
    return "status-confirmed";
  }

  if (normalized === "cancelada") {
    return "status-cancelled";
  }

  return "status-pending";
}

export function createPdfDownload(filename, content) {
  const blob = new Blob([content], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function wait(ms = 800) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
