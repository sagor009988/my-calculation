export interface DecodedQRData {
  type: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment" | "Account" | "Unknown";
  params: Record<string, any>;
  rawUrl?: string;
  userAccount?: {
    id: string;
    name: string;
    email?: string;
  };
}

/**
 * Encodes calculation data into a shareable URL string
 */
export function encodeCalculationToURL(
  type: "Salary" | "Tax" | "Loan" | "EMI" | "Savings" | "Investment",
  params: Record<string, any>
): string {
  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://calculate.app";
  let path = "/bd/salary-calculator";
  if (type === "Tax") path = "/bd/tax-calculator";
  if (type === "Loan") path = "/bd/loan-calculator";
  if (type === "EMI") path = "/bd/emi-calculator";
  if (type === "Savings") path = "/savings-calculator";
  if (type === "Investment") path = "/investment-calculator";

  const searchParams = new URLSearchParams();
  searchParams.set("type", type);

  Object.entries(params).forEach(([key, val]) => {
    if (val !== undefined && val !== null && val !== "") {
      searchParams.set(key, String(val));
    }
  });

  return `${baseUrl}${path}?${searchParams.toString()}`;
}

/**
 * Decodes scanned QR code string (URL or JSON payload or plain text) into structured calculation parameters
 */
export function decodeQRData(scannedText: string): DecodedQRData {
  const cleanText = scannedText.trim();

  // 1. Try parsing as JSON payload
  try {
    const parsed = JSON.parse(cleanText);
    if (parsed && typeof parsed === "object") {
      if (parsed.type === "Account" || parsed.accountId) {
        return {
          type: "Account",
          params: parsed,
          userAccount: {
            id: parsed.accountId || parsed.id || "USR-88492",
            name: parsed.name || "Calculate User Account",
            email: parsed.email || "user@calculate.app",
          },
        };
      }
      return {
        type: parsed.type || "Salary",
        params: parsed.params || parsed,
      };
    }
  } catch (e) {
    // Not valid JSON, continue to URL parsing
  }

  // 2. Try parsing as URL
  try {
    const url = new URL(cleanText.startsWith("http") ? cleanText : `https://${cleanText}`);
    const searchParams = url.searchParams;

    let type: DecodedQRData["type"] = "Salary";
    if (url.pathname.includes("tax")) type = "Tax";
    if (url.pathname.includes("loan")) type = "Loan";
    if (url.pathname.includes("emi")) type = "EMI";
    if (url.pathname.includes("savings")) type = "Savings";
    if (url.pathname.includes("investment")) type = "Investment";
    if (searchParams.get("type")) {
      type = searchParams.get("type") as DecodedQRData["type"];
    }

    const params: Record<string, any> = {};
    searchParams.forEach((value, key) => {
      if (key !== "type") {
        const num = Number(value);
        params[key] = isNaN(num) ? value : num;
      }
    });

    return {
      type,
      params,
      rawUrl: cleanText,
    };
  } catch (e) {
    // Plain text payload
    return {
      type: "Unknown",
      params: { text: cleanText },
    };
  }
}
