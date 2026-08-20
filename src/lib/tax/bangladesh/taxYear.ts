import { CURRENT_BD_TAX_RULES, TaxRuleSet } from "./taxRules";

export function getActiveTaxRuleSet(year?: string): TaxRuleSet {
  // In the future, multiple tax year rule sets (e.g. 2023-2024, 2024-2025, 2025-2026) can be looked up here
  return CURRENT_BD_TAX_RULES;
}

export function getAvailableTaxYears(): string[] {
  return ["2024–2025", "2023–2024 (Archive)"];
}
