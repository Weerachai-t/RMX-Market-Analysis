"use client";

export default function SalesVolumePage() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        Sales Volume
      </h1>

      <div className="bg-white rounded-lg shadow p-6">
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left">Plant</th>
              <th className="text-left">Year</th>
              <th className="text-left">Month</th>
              <th className="text-left">Volume</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Ratchaburi</td>
              <td>2026</td>
              <td>8</td>
              <td>45,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}