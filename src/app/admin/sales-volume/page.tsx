"use client";

import { useState } from "react";

interface SalesVolume {
  id: number;
  plant: string;
  year: number;
  month: number;
  readyMix: number;
  precast: number;
  revenue: number;
}

export default function SalesVolumePage() {
  const [form, setForm] = useState({
    plant: "Ratchaburi",
    year: 2026,
    month: 8,
    readyMix: "",
    precast: "",
    revenue: "",
  });

  const [data] = useState<SalesVolume[]>([
    {
      id: 1,
      plant: "Ratchaburi",
      year: 2026,
      month: 7,
      readyMix: 45000,
      precast: 2500,
      revenue: 95,
    },
    {
      id: 2,
      plant: "Phetchaburi",
      year: 2026,
      month: 7,
      readyMix: 32000,
      precast: 1500,
      revenue: 68,
    },
  ]);

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    console.log(form);

    // POST API
    // await fetch('/api/sales-volume', {})

    alert("Save Success");
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Sales Volume Management
          </h1>

          <p className="text-slate-500">
            Monthly Sales Volume by Plant
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h2 className="text-xl font-semibold mb-6">
          Add Sales Volume
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
        >
          <div>
            <label className="block mb-2 text-sm font-medium">
              Plant
            </label>

            <select
              className="w-full border rounded-lg p-3"
              value={form.plant}
              onChange={(e) =>
                setForm({
                  ...form,
                  plant: e.target.value,
                })
              }
            >
              <option>
                Ratchaburi
              </option>
              <option>
                Phetchaburi
              </option>
              <option>
                Kanchanaburi
              </option>
              <option>
                Prachuap
              </option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Year
            </label>

            <input
              type="number"
              value={form.year}
              className="w-full border rounded-lg p-3"
              onChange={(e) =>
                setForm({
                  ...form,
                  year: Number(
                    e.target.value
                  ),
                })
              }
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Month
            </label>

            <select
              value={form.month}
              className="w-full border rounded-lg p-3"
              onChange={(e) =>
                setForm({
                  ...form,
                  month: Number(
                    e.target.value
                  ),
                })
              }
            >
              {[...Array(12)].map(
                (_, index) => (
                  <option
                    key={index + 1}
                    value={index + 1}
                  >
                    {index + 1}
                  </option>
                )
              )}
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium">
              Ready Mix Volume (m³)
            </label>

            <input
              type="number"
              className="w-full border rounded-lg p-3"
              value={form.readyMix}
              onChange={(e) =>
                setForm({
                  ...form,
                  readyMix:
                    e.target.value,
                })
              }
            />
          </div>

