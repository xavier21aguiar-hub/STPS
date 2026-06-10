const STORAGE_KEY = "stps-docentes-prototype";

export function loadStoredState(fallbackState) {
  if (typeof window === "undefined") {
    return fallbackState;
  }

  const saved = window.localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return fallbackState;
  }

  try {
    return JSON.parse(saved);
  } catch {
    return fallbackState;
  }
}

export function persistState(state) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
