export interface CountryConfig {
  code: string;
  name: string;
  slug: string;
  currency: {
    code: string;
    symbol: string;
    name: string;
  };
  flag: string;
  isActive: boolean;
  taxYearLabel?: string;
  calculators: string[];
}

export const COUNTRIES: Record<string, CountryConfig> = {
  BD: {
    code: "BD",
    name: "Bangladesh",
    slug: "bd",
    currency: {
      code: "BDT",
      symbol: "৳",
      name: "Bangladeshi Taka",
    },
    flag: "🇧🇩",
    isActive: true,
    taxYearLabel: "2024–2025",
    calculators: ["salary", "tax", "loan", "emi", "savings", "investment"],
  },
  FINLAND: {
    code: "FI",
    name: "Finland",
    slug: "finland",
    currency: {
      code: "EUR",
      symbol: "€",
      name: "Euro",
    },
    flag: "🇫🇮",
    isActive: false,
    calculators: ["salary", "tax", "loan"],
  },
  UK: {
    code: "GB",
    name: "United Kingdom",
    slug: "uk",
    currency: {
      code: "GBP",
      symbol: "£",
      name: "British Pound",
    },
    flag: "🇬🇧",
    isActive: false,
    calculators: ["salary", "tax", "loan"],
  },
  USA: {
    code: "US",
    name: "United States",
    slug: "usa",
    currency: {
      code: "USD",
      symbol: "$",
      name: "US Dollar",
    },
    flag: "🇺🇸",
    isActive: false,
    calculators: ["salary", "tax", "loan"],
  },
  CANADA: {
    code: "CA",
    name: "Canada",
    slug: "canada",
    currency: {
      code: "CAD",
      symbol: "CA$",
      name: "Canadian Dollar",
    },
    flag: "🇨🇦",
    isActive: false,
    calculators: ["salary", "tax", "loan"],
  },
  UAE: {
    code: "AE",
    name: "United Arab Emirates",
    slug: "uae",
    currency: {
      code: "AED",
      symbol: "AED",
      name: "UAE Dirham",
    },
    flag: "🇦🇪",
    isActive: false,
    calculators: ["salary", "tax", "loan"],
  },
};

export const DEFAULT_COUNTRY = COUNTRIES.BD;
