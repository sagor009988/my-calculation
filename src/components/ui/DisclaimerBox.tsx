import React from "react";
import { AlertTriangle, Info, Calendar, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config/site";

interface DisclaimerBoxProps {
  type?: "tax" | "financial" | "general";
  taxYear?: string;
  lastUpdated?: string;
  assumptions?: string[];
  customText?: string;
}

export const DisclaimerBox: React.FC<DisclaimerBoxProps> = ({
  type = "general",
  taxYear,
  lastUpdated,
  assumptions = [],
  customText,
}) => {
  const text =
    customText ||
    (type === "tax"
      ? SITE_CONFIG.disclaimers.tax
      : type === "financial"
      ? SITE_CONFIG.disclaimers.financial
      : SITE_CONFIG.disclaimers.general);

  return (
    <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 dark:border-amber-900/40 dark:bg-amber-950/20 p-4 md:p-5 text-amber-900 dark:text-amber-200 text-xs leading-relaxed space-y-3">
      <div className="flex items-start gap-2.5">
        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">{text}</p>
          {(taxYear || lastUpdated) && (
            <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-amber-800/80 dark:text-amber-300/80 font-mono">
              {taxYear && (
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> Tax Year: {taxYear}
                </span>
              )}
              {lastUpdated && (
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Rules Updated: {lastUpdated}
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      {assumptions.length > 0 && (
        <div className="pt-2 border-t border-amber-200/50 dark:border-amber-900/30">
          <p className="font-bold text-[11px] uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1 flex items-center gap-1">
            <Info className="w-3 h-3" /> Important Assumptions:
          </p>
          <ul className="list-disc list-inside space-y-0.5 text-amber-800/90 dark:text-amber-300/90">
            {assumptions.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
