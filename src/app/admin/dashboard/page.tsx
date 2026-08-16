"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [province, setProvince] =
    useState("");

  const [provinces, setProvinces] =
    useState<string[]>([]);

  const [kpi, setKpi] =
    useState<any>(null);

  useEffect(() => {
    loadProvinces();
    loadKpi();
  }, []);

  async function loadProvinces() {
    const res = await fetch(
      "/api/dashboard/provinces"
    );

    const data = await res.json();

    setProvinces(data);
  }

  async function loadKpi(
    selectedProvince?: string
  ) {
    const res = await fetch(
      `/api/dashboard/kpi?province=${
        selectedProvince || ""
      }`
    );

    const data = await res.json();

    setKpi(data);
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        <select
          value={province}
          onChange={(e) => {
            setProvince(e.target.value);
            loadKpi(e.target.value);
          }}
          className="border rounded-lg p-2"
        >
          <option value="">
            All Province
          </option>

          {provinces.map((p) => (
            <option
              key={p}
              value={p}
            >
              {p}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <div className="text-slate-500">
            Sales Volume
          </div>

          <div className="text-3xl font-bold">
            {kpi?.salesVolume?.toLocaleString()}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <div className="text-slate-500">
            Revenue
          </div>

          <div className="text-3xl font-bold">
            {kpi?.revenue?.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}