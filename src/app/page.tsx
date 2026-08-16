import SalesChart from "@/components/SalesChart";


export default function Page() {
return (   <main className="p-6">
      


);



      {/* Header */}
      <section className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-4xl font-bold">
            Market Analysis Dashboard
          </h1>
          <p className="text-blue-200 mt-2">
            Ready-Mix Concrete & Concrete Products Intelligence Platform
          </p>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          <Card title="Market Size" value="2.50M m³" />
          <Card title="Market Share" value="18.2%" />
          <Card title="Active Customers" value="325" />
          <Card title="Projects" value="45" />
          <Card title="Opportunity" value="185 MB" />
        </div>
      </section>
        <SalesChart />
      {/* Main Dashboard */}
      <section className="max-w-7xl mx-auto px-6 pb-6">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">

          {/* Market Share */}
          <div className="xl:col-span-8 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Market Share Analysis
            </h2>

            <div className="h-80 bg-slate-50 border rounded-xl flex items-center justify-center">
              Market Share Chart
            </div>
          </div>

          {/* Customer Segment */}
          <div className="xl:col-span-4 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Customer Segmentation
            </h2>

            <div className="space-y-3">
              <Progress label="Contractor" value={40} />
              <Progress label="Developer" value={25} />
              <Progress label="Precast Factory" value={20} />
              <Progress label="Government" value={15} />
            </div>
          </div>

          {/* GIS Map */}
          <div className="xl:col-span-8 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              GIS Market Coverage
            </h2>

            <div className="h-[420px] bg-slate-100 rounded-xl flex items-center justify-center">
              Interactive Map (Leaflet / Google Maps)
            </div>
          </div>

          {/* Competitor */}
          <div className="xl:col-span-4 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Competitor Intelligence
            </h2>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2">Company</th>
                  <th className="text-center">Price</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="py-3">CPAC</td>
                  <td className="text-center">2,200</td>
                </tr>

                <tr className="border-b">
                  <td className="py-3">TPI</td>
                  <td className="text-center">2,050</td>
                </tr>

                <tr>
                  <td className="py-3">Local Plant</td>
                  <td className="text-center">1,950</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Forecast */}
          <div className="xl:col-span-6 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Demand Forecast
            </h2>

            <div className="h-80 bg-slate-50 border rounded-xl flex items-center justify-center">
              Forecast Chart
            </div>
          </div>

          {/* Capacity */}
          <div className="xl:col-span-3 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Plant Capacity
            </h2>

            <div className="space-y-4">
              <Progress label="Plant A" value={85} />
              <Progress label="Plant B" value={76} />
              <Progress label="Plant C" value={92} />
            </div>
          </div>

          {/* Executive Insight */}
          <div className="xl:col-span-3 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              AI Insights
            </h2>

            <ul className="space-y-3 text-sm">
              <li>✅ Market Share +2.5%</li>
              <li>✅ New Project 12 Sites</li>
              <li>✅ Opportunity 185 ล้านบาท</li>
              <li>✅ Plant C ใกล้เต็มกำลังผลิต</li>
              <li>✅ ลูกค้า Top10 = 65% ของยอดขาย</li>
            </ul>
          </div>

          {/* High Potential Customers */}
          <div className="xl:col-span-12 bg-white rounded-2xl shadow p-6">
            <h2 className="text-xl font-bold mb-4">
              Customer Opportunities
            </h2>

            <table className="w-full">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-3">Customer</th>
                  <th className="text-left p-3">Province</th>
                  <th className="text-right p-3">Potential (MB)</th>
                </tr>
              </thead>

              <tbody>
                <tr className="border-b">
                  <td className="p-3">CHAMP Concrete</td>
                  <td className="p-3">Prachuap Khiri Khan</td>
                  <td className="p-3 text-right">18</td>
                </tr>

                <tr className="border-b">
                  <td className="p-3">Kanthong</td>
                  <td className="p-3">Ratchaburi</td>
                  <td className="p-3 text-right">12</td>
                </tr>

                <tr>
                  <td className="p-3">Benjapolchai</td>
                  <td className="p-3">Nakhon Pathom</td>
                  <td className="p-3 text-right">8</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>
      </section>
    </main>
  );
}

function Card({
  title,
  value,
}: {
  title: string;
  value: string;
}) {
  return (
    <div className="bg-white rounded-2xl shadow p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <h3 className="text-3xl font-bold text-blue-900 mt-2">
        {value}
      </h3>
    </div>
  );
}

function Progress({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div>
      <div className="flex justify-between mb-1 text-sm">
        <span>{label}</span>
        <span>{value}%</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-3">
        <div
          className="bg-blue-600 h-3 rounded-full"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
 
}

