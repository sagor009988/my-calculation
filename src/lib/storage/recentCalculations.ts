export interface RecentCalculation {
  id: string;
  type: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment";
  title: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  date: string;
  url: string;
}

const STORAGE_KEY = "finora_recent_calculations_v1";

export function getRecentCalculations(): RecentCalculation[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error("Failed to read recent calculations from localStorage", e);
    return [];
  }
}

export function saveRecentCalculation(calc: Omit<RecentCalculation, "id" | "date">) {
  if (typeof window === "undefined") return;
  try {
    const history = getRecentCalculations();
    const newEntry: RecentCalculation = {
      ...calc,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    };

    // Filter out duplicates with same title/metric
    const filtered = history.filter((item) => item.url !== calc.url || item.keyMetricValue !== calc.keyMetricValue);
    const updated = [newEntry, ...filtered].slice(0, 8); // Keep top 8 recent

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error("Failed to save calculation to localStorage", e);
  }
}

export function clearRecentCalculations() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {
    console.error("Failed to clear localStorage", e);
  }
}
