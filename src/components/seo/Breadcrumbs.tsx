import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { buildBreadcrumbJsonLd, JsonLd } from "./JsonLd";

export interface BreadcrumbCrumb {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbCrumb[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  const fullCrumbs = [{ name: "Home", url: "/" }, ...items];

  const jsonLdData = buildBreadcrumbJsonLd(
    fullCrumbs.map((c) => ({
      name: c.name,
      item: `https://calculate.app${c.url}`,
    }))
  );

  return (
    <nav aria-label="Breadcrumb" className="py-2">
      <JsonLd data={jsonLdData} />
      <ol className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
        <li>
          <Link href="/" className="flex items-center gap-1 hover:text-emerald-600 dark:hover:text-emerald-400 transition font-medium">
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((crumb, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0" />
              {isLast ? (
                <span className="font-bold text-slate-900 dark:text-white" aria-current="page">
                  {crumb.name}
                </span>
              ) : (
                <Link href={crumb.url} className="hover:text-emerald-600 dark:hover:text-emerald-400 transition font-medium">
                  {crumb.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
