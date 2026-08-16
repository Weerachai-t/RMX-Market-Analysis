"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ComposedChart,
} from "recharts";

const data = [
  { month: "Jan", volume: 32000, revenue: 68 },
  { month: "Feb", volume: 35000, revenue: 72 },
  { month: "Mar", volume: 38000, revenue: 77 },
  { month: "Apr", volume: 36000, revenue: 74 },
  { month: "May", volume: 41000, revenue: 82 },
  { month: "Jun", volume: 45000, revenue: 90 },
  { month: "Jul", volume: 47000, revenue: 95 },
  { month: "Aug", volume: 43000, revenue: 88 },
  { month: "Sep", volume: 46000, revenue: 93 },
  { month: "Oct", volume: 50000, revenue: 101 },
  { month: "Nov", volume: 52000, revenue: 105 },
  { month: "Dec", volume: 55000, revenue: 110 },
];

export default function SalesChart() {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">
          Sales Performance
        </h2>
        <p className="text-sm text-slate-500">
          Ready-Mix Concrete Volume & Revenue
        </p>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis
              yAxisId="left"
              label={{
                value: "Volume (m³)",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <YAxis
              yAxisId="right"
              orientation="right"
              label={{
                value: "Revenue (MB)",
                angle: 90,
                position: "insideRight",
              }}
            />

            <Tooltip />
            <Legend />

            <Bar
              yAxisId="left"
              dataKey="volume"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
              name="Volume (m³)"
            />

            <Line
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              stroke="#f97316"
              strokeWidth={3}
              dot={{ r: 4 }}
              name="Revenue (MB)"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}