// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  IndexedDB Utility — Saved Calculations Store
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// NOTE: the DB name has a typo vs the brand (metacalc) but is kept on purpose —
// renaming it would make every user's existing saved calculations disappear.
const DB_NAME = "metalcalc_db";
const DB_VERSION = 1;
const STORE_NAME = "calculations";

export interface SavedCalc {
  id: string;              // unique ID (timestamp-based)
  calcType: string;        // "Round Pipe" | "MS Angle" etc.
  category: string;        // "Pipe / Tube" | "Structural" etc.
  material: string;        // "Mild Steel (IS 2062)"
  inputs: { label: string; value: string; unit: string }[];
  unitWeight: number;      // kg
  pieces: number;
  totalWeight: number;     // kg
  density: number;         // kg/m³
  costPerKg: number | null; // ₹ — null when no rate is available for the material
  totalCost: number | null; // ₹
  savedAt: number;         // Date.now()
  note?: string;           // optional user note
  isCompare?: boolean;     // flagged for comparison
}

// ── Open DB (connection is cached and reused) ──
let dbPromise: Promise<IDBDatabase> | null = null;
function openDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB not supported"));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("calcType", "calcType", { unique: false });
        store.createIndex("category", "category", { unique: false });
        store.createIndex("savedAt", "savedAt", { unique: false });
        store.createIndex("material", "material", { unique: false });
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); dbPromise = null; };
      resolve(db);
    };
    request.onerror = () => { dbPromise = null; reject(request.error); };
    request.onblocked = () => { dbPromise = null; reject(new Error("IndexedDB open blocked by another tab")); };
  });
  return dbPromise;
}

// ── SAVE ──
export async function saveCalc(calc: Omit<SavedCalc, "id" | "savedAt">): Promise<SavedCalc> {
  const db = await openDB();
  const entry: SavedCalc = {
    ...calc,
    id: `calc_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    savedAt: Date.now(),
  };

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).add(entry);
    tx.oncomplete = () => resolve(entry);
    tx.onerror = () => reject(tx.error);
  });
}

// ── GET ALL (sorted by savedAt desc) ──
export async function getAllCalcs(): Promise<SavedCalc[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).index("savedAt").getAll();
    request.onsuccess = () => resolve((request.result as SavedCalc[]).reverse());
    request.onerror = () => reject(request.error);
  });
}

// ── GET BY ID ──
export async function getCalcById(id: string): Promise<SavedCalc | undefined> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).get(id);
    request.onsuccess = () => resolve(request.result as SavedCalc | undefined);
    request.onerror = () => reject(request.error);
  });
}

// ── GET BY CATEGORY ──
export async function getCalcsByCategory(category: string): Promise<SavedCalc[]> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).index("category").getAll(category);
    request.onsuccess = () => resolve((request.result as SavedCalc[]).reverse());
    request.onerror = () => reject(request.error);
  });
}

// ── DELETE ──
export async function deleteCalc(id: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ── DELETE ALL ──
export async function clearAllCalcs(): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ── UPDATE NOTE ──
export async function updateCalcNote(id: string, note: string): Promise<void> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);
    getReq.onsuccess = () => {
      const entry = getReq.result as SavedCalc;
      if (entry) {
        entry.note = note;
        store.put(entry);
      }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ── TOGGLE COMPARE FLAG ──
export async function toggleCompare(id: string): Promise<boolean> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const getReq = store.get(id);
    let result = false;
    getReq.onsuccess = () => {
      const entry = getReq.result as SavedCalc | undefined;
      if (!entry) return; // FIX: missing entry used to leave the promise pending forever
      entry.isCompare = !entry.isCompare;
      result = entry.isCompare;
      store.put(entry);
    };
    tx.oncomplete = () => resolve(result);
    tx.onerror = () => reject(tx.error);
  });
}

// ── GET COMPARE LIST ──
export async function getCompareCalcs(): Promise<SavedCalc[]> {
  const all = await getAllCalcs();
  return all.filter(c => c.isCompare);
}

// ── CLEAR COMPARE FLAGS ──
export async function clearCompareFlags(): Promise<void> {
  const all = await getAllCalcs();
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    all.forEach(c => {
      if (c.isCompare) {
        c.isCompare = false;
        store.put(c);
      }
    });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

// ── COUNT ──
export async function getCalcCount(): Promise<number> {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const request = tx.objectStore(STORE_NAME).count();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}