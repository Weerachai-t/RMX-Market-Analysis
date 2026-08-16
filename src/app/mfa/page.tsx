"use client";

import { useState } from "react";

export default function MFAPage() {
  const [otp, setOtp] = useState("");

  return (
    <div className="max-w-md mx-auto mt-40">
      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Multi Factor Authentication
        </h2>

        <input
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full border p-3 rounded"
          placeholder="Enter OTP"
        />

        <button className="w-full bg-green-600 text-white mt-4 p-3 rounded">
          Verify
        </button>
      </div>
    </div>
  );
}