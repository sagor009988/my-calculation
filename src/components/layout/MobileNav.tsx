"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DollarSign, Landmark, CreditCard, PiggyBank, Grid } from "lucide-react";

export const MobileNav: React.FC = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Salary", href: "/bd/salary-calculator", icon: DollarSign },
    { name: "Tax", href: "/bd/tax-calculator", icon: Landmark },
    { name: "Loan", href: "/bd/loan-calculator", icon: CreditCard },
    { name: "Savings", href: "/savings-calculator", icon: PiggyBank },
    { name: "All Tools", href: "/tools", icon: Grid },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 px-2 py-1.5 shadow-2xl">
      <div className="grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                isActive
                  ? "text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50/80 dark:bg-emerald-950/40"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5 mb-0.5" />
              <span className="text-[10px] tracking-tight">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
