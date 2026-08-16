"use client";

export default function ResetPasswordPage() {
  return (
    <div className="max-w-lg mx-auto mt-20">
      <div className="bg-white p-8 rounded-xl shadow">

        <h1 className="text-2xl font-bold mb-6">
          Reset Password
        </h1>

        <input
          className="w-full border p-3 rounded mb-4"
          placeholder="Email"
        />

        <button className="bg-blue-600 text-white px-5 py-3 rounded">
          Send Reset Link
        </button>

      </div>
    </div>
  );
}