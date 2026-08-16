import {
  Factory,
  ShieldCheck,
  FileText,
  Users,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-100 p-6 flex flex-col">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          ReadyMix Directory Marketplace
        </p>
      </div>

      {/* KPI */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        <KPI
          title="โรงงานทั้งหมด"
          value="257"
          icon={<Factory size={28} />}
          color="bg-blue-500"
        />

        <KPI
          title="Verified Plant"
          value="198"
          icon={<ShieldCheck size={28} />}
          color="bg-green-500"
        />

        <KPI
          title="RFQ ใหม่"
          value="36"
          icon={<FileText size={28} />}
          color="bg-orange-500"
        />

        <KPI
          title="สมาชิก"
          value="1,245"
          icon={<Users size={28} />}
          color="bg-purple-500"
        />
      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* RFQ ล่าสุด */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-slate-900">
            RFQ ล่าสุด
          </h2>

          <div className="overflow-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b text-slate-500 text-sm">
                  <th className="text-left py-3 font-medium">
                    ลูกค้า
                  </th>
                  <th className="text-left py-3 font-medium">
                    จังหวัด
                  </th>
                  <th className="text-left py-3 font-medium">
                    ปริมาณ
                  </th>
                  <th className="text-left py-3 font-medium">
                    สถานะ
                  </th>
                </tr>
              </thead>

              <tbody className="text-sm">
                <tr className="border-b">
                  <td className="py-3 font-medium text-slate-900">
                    ABC Construction
                  </td>
                  <td className="text-slate-600">ราชบุรี</td>
                  <td className="text-slate-600">350 m³</td>
                  <td>
                    <span className="bg-yellow-100 text-yellow-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      NEW
                    </span>
                  </td>
                </tr>

                <tr className="border-b">
                  <td className="py-3 font-medium text-slate-900">
                    Thai Builder
                  </td>
                  <td className="text-slate-600">เพชรบุรี</td>
                  <td className="text-slate-600">500 m³</td>
                  <td>
                    <span className="bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      PROCESSING
                    </span>
                  </td>
                </tr>

                <tr>
                  <td className="py-3 font-medium text-slate-900">
                    Mega Project
                  </td>
                  <td className="text-slate-600">นครปฐม</td>
                  <td className="text-slate-600">1,200 m³</td>
                  <td>
                    <span className="bg-green-100 text-green-700 px-2.5 py-1 rounded-full text-xs font-semibold">
                      QUOTED
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* จังหวัดยอดนิยม */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-slate-900">
            จังหวัดยอดนิยม
          </h2>

          <div className="space-y-4">
            <ProvinceItem
              province="ราชบุรี"
              value="42 RFQ"
            />

            <ProvinceItem
              province="เพชรบุรี"
              value="38 RFQ"
            />

            <ProvinceItem
              province="กาญจนบุรี"
              value="29 RFQ"
            />

            <ProvinceItem
              province="นครปฐม"
              value="25 RFQ"
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-green-600" />

            <h2 className="text-xl font-semibold text-slate-900">
              Market Overview
            </h2>
          </div>

          <ul className="space-y-3 text-slate-600 text-sm">
            <li>• จำนวน RFQ เพิ่มขึ้น 12% จากเดือนที่ผ่านมา</li>
            <li>• จังหวัดราชบุรีมีความต้องการสูงสุดในภูมิภาค</li>
            <li>• โรงงาน Verified เพิ่มขึ้น 15 โรง</li>
            <li>• อัตรา Lead Conversion อยู่ที่ 32%</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-xl font-semibold mb-4 text-slate-900">
            Quick Actions
          </h2>

          <div className="grid grid-cols-2 gap-4">
            <button className="bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-xl font-medium text-sm transition-colors shadow-sm">
              + เพิ่มโรงงานใหม่
            </button>
            <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 p-3 rounded-xl font-medium text-sm transition-colors">
              จัดการ RFQ ทั้งหมด
            </button>
            <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 p-3 rounded-xl font-medium text-sm transition-colors">
              ตรวจสอบสมาชิก
            </button>
            <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 p-3 rounded-xl font-medium text-sm transition-colors">
              รายงานสถิติเชิงลึก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 flex justify-between items-center">
      <div>
        <p className="text-slate-500 text-sm">{title}</p>
        <h3 className="text-2xl md:text-3xl font-bold mt-1 text-slate-900">
          {value}
        </h3>
      </div>
      <div className={`${color} text-white p-3.5 rounded-xl shadow-sm`}>
        {icon}
      </div>
    </div>
  );
}

function ProvinceItem({
  province,
  value,
}: {
  province: string;
  value: string;
}) {
  return (
    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
      <span className="font-medium text-slate-800 text-sm">📍 {province}</span>
      <span className="text-xs font-semibold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-lg">
        {value}
      </span>
    </div>
  );
}