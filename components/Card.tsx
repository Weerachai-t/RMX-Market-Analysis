import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

interface CardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  icon?: ReactNode;
}

export default function Card({
  title,
  value,
  subtitle,
  trend,
  icon,
}: CardProps) {
  const isPositive = trend !== undefined && trend >= 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border p-5 hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="text-3xl font-bold text-slate-900 mt-2">
            {value}
          </h3>

          {subtitle && (
            <p className="text-xs text-slate-400 mt-1">
              {subtitle}
            </p>
          )}
        </div>

        {icon && (
          <div className="bg-blue-50 text-blue-600 p-3 rounded-xl">
            {icon}
          </div>
        )}
      </div>

      {trend !== undefined && (
        <div className="mt-4">
          <span
            className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
              isPositive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {isPositive ? (
              <TrendingUp size={14} />
            ) : (
              <TrendingDown size={14} />
            )}

            {Math.abs(trend)}%
          </span>
        </div>
      )}
    </div>
  );
}
