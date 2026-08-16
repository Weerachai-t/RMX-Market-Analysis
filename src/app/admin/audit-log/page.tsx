export default function AuditLogPage() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Audit Log
      </h1>

      <div className="bg-white rounded-xl shadow">

        <table className="w-full">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Module</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Weerachai</td>
              <td>UPDATE</td>
              <td>Sales Volume</td>
              <td>2026-08-16</td>
            </tr>
          </tbody>
        </table>

      </div>

    </div>
  );
}