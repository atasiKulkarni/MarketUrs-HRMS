
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  subtitle: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  trend?: string;
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconBg,
  iconColor,
  trend,
}: StatsCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5">

      {/* Decorative Background */}
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-50/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Card Header */}
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#142d4e]">
            {value.toLocaleString("en-IN")}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${iconBg}`}
        >
          <Icon size={22} strokeWidth={1.8} className={iconColor} />
        </div>
      </div>

      {/* Card Footer */}
      <div className="relative mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
        <p className="text-xs font-medium text-slate-400">
          {subtitle}
        </p>

        {trend && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-600">
            <ArrowUpRight size={13} strokeWidth={2.5} />
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}
