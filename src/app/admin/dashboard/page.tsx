import {
  Factory,
  Users,
  TrendingUp,
  BriefcaseBusiness,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Executive Dashboard
        </h1>

        <p className="text-slate-500">
          Ready-Mix Concrete & Concrete Products Market Analysis
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <KpiCard
          title="Sales Volume"
          value="455,000 m³"
          icon={<Factory size={24} />}
        />

        <KpiCard
          title="Market Share"
          value="18.2%"
          icon={<TrendingUp size={24} />}
        />

        <KpiCard
          title="Active Customers"
          value="325"
          icon={<Users size={24} />}
        />

        <KpiCard
          title="Project Pipeline"
          value="185 MB"
          icon={<BriefcaseBusiness size={24} />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-7 gap-6">
        <div className="xl:col-span-4 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Monthly Sales Volume
          </h2>

          <div className="h-80 flex items-center justify-center border rounded-xl bg-slate-50">
            SalesChart Component
          </div>
        </div>

        <div className="xl:col-span-3 bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Plant Capacity Utilization
          </h2>

          <div className="space-y-5">
            <CapacityBar
              name="Ratchaburi Plant"
              value={85}
            />

            <CapacityBar
              name="Phetchaburi Plant"
              value={76}
            />

            <CapacityBar
              name="Kanchanaburi Plant"
              value={92}
            />

            <CapacityBar
              name="Prachuap Plant"
              value={68}
            />
          </div>
        </div>
      </div>

      {/* Customer + Pipeline */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Top Customers
          </h2>

          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">
                  Customer
                </th>
                <th className="text-right">
                  Volume
                </th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="py-3">
                  CHAMP Concrete
                </td>
                <td className="text-right">
                  45,000
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3">
                  Kanthong
                </td>
                <td className="text-right">
                  38,000
                </td>
              </tr>

              <tr>
                <td className="py-3">
                  Benjapolchai
                </td>
                <td className="text-right">
                  32,000
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-xl font-semibold mb-4">
            Project Pipeline
          </h2>

          <div className="space-y-4">
            <PipelineItem
              stage="Lead"
              count={42}
            />

            <PipelineItem
              stage="Qualified"
              count={28}
            />

            <PipelineItem
              stage="Quotation"
              count={18}
            />

            <PipelineItem
              stage="Negotiation"
              count={9}
            />

            <PipelineItem
              stage="Won"
              count={5}
            />
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-4">
          AI Business Insights
        </h2>

        <ul className="space-y-3">
          <li>
            ✅ Market Share เพิ่มขึ้น 2.5%
          </li>

          <li>
            ✅ จังหวัดประจวบฯ มีโครงการใหม่
            12 โครงการ
          </li>

          <li>
            ✅ Plant Kanchanaburi ใช้กำลังผลิต
            92%
          </li>

          <li>
            ✅ Top 10 Customers คิดเป็น 65%
            ของยอดขายรวม
          </li>

          <li>
            ✅ Opportunity Pipeline รวม
            185 ล้านบาท
          </li>
        </ul>
      </div>
    </div>
  );
}

function KpiCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-2">
            {value}
          </h3>
        </div>

        <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

function CapacityBar({
  name,
  value,
}: {
  name: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span>{name}</span>
        <span>{value}%</span>
      </div>

      <div className="h-3 bg-slate-200 rounded-full">
        <div
          className={`h-3 rounded-full ${
            value >= 90
              ? "bg-red-500"
              : value >= 80
              ? "bg-green-600"
              : "bg-blue-600"
          }`}
          style={{
            width: `${value}%`,
          }}
        />
      </div>
    </div>
  );
}

function PipelineItem({
  stage,
  count,
}: {
  stage: string;
  count: number;
}) {
  return (
    <div className="flex justify-between border rounded-lg p-4">
      <span>{stage}</span>
      <span className="font-bold">{count}</span>
    </div>
  );
}