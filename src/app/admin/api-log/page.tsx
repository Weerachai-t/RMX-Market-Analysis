export default function ApiLogPage() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        API Tracking
      </h1>

      <div className="bg-white rounded-xl shadow p-6">

        <p>GET /api/dashboard</p>
        <p>POST /api/sales-volume</p>
        <p>PUT /api/customer</p>

      </div>

    </div>
  );
}