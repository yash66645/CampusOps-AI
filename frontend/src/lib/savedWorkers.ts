const savedWorkersKey = "anga.savedWorkers";

export type SavedWorker = {
  id: string;
  name: string;
  phone: string;
  skill: string;
  area: string;
  rating: number;
  expectedWage: number;
  verified: boolean;
  photoUrl?: string;
};

export function getSavedWorkers(): SavedWorker[] {
  if (typeof window === "undefined") return [];

  try {
    const value = JSON.parse(localStorage.getItem(savedWorkersKey) || "[]");
    return Array.isArray(value) ? (value as SavedWorker[]) : [];
  } catch {
    return [];
  }
}

function updateSavedWorkers(workers: SavedWorker[]) {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(savedWorkersKey, JSON.stringify(workers));
  } catch {
    // Keep the app usable if browser storage is unavailable.
  }
}

export function isWorkerSaved(id: string) {
  return getSavedWorkers().some((worker) => worker.id === id);
}

export function saveWorker(worker: SavedWorker) {
  const next = [
    worker,
    ...getSavedWorkers().filter((item) => item.id !== worker.id),
  ].slice(0, 30);

  updateSavedWorkers(next);
  return next;
}

export function removeSavedWorker(id: string) {
  const next = getSavedWorkers().filter((worker) => worker.id !== id);
  updateSavedWorkers(next);
  return next;
}
