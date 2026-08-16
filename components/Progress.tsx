interface ProgressProps {
  label: string;
  value: number;
  color?: "blue" | "green" | "yellow" | "red";
  showPercentage?: boolean;
}

export default function Progress({
  label,
  value,
  color = "blue",
  showPercentage = true,
}: ProgressProps) {
  const colors = {
    blue: "bg-blue-600",
    green: "bg-green-600",
    yellow: "bg-yellow-500",
    red: "bg-red-600",
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-slate-700">
          {label}
        </span>

        {showPercentage && (
          <span className="font-semibold text-slate-900">
            {value}%
          </span>
        )}
      </div>

      <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${colors[color]}`}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
    </div>
  );
}