"use client";

import { useState } from "react";
import { Eye, EyeOff, Building2 } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    username: "",
    password: "",
    remember: false,
  });

  async function handleLogin(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const result =
        await response.json();

      if (result.success) {
        window.location.href =
          "/admin/dashboard";
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error(error);

      alert("Login Failed");
    }

    setLoading(false);
  }

  return (
    <div className="min-h-screen flex">
      {/* Left Section */}
      <div className="hidden lg:flex flex-1 bg-blue-900 text-white items-center justify-center">
        <div className="max-w-md text-center">
          <Building2
            size={80}
            className="mx-auto mb-6"
          />

          <h1 className="text-4xl font-bold mb-4">
            Market Analysis Platform
          </h1>

          <p className="text-blue-200">
            Ready-Mix Concrete &
            Concrete Products
          </p>

          <div className="mt-10 space-y-3 text-left">
            <p>
              ✅ Sales Volume Analysis
            </p>
            <p>
              ✅ Market Share Dashboard
            </p>
            <p>
              ✅ Customer Intelligence
            </p>
            <p>
              ✅ Forecast & Analytics
            </p>
          </div>
        </div>
      </div>

      {/* Login Form */}
      <div className="flex-1 bg-slate-100 flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold">
              Sign In
            </h2>

            <p className="text-slate-500 mt-2">
              Welcome back
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            className="space-y-5"
          >
            {/* Username */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Username
              </label>

              <input
                type="text"
                value={form.username}
                onChange={(e) =>
                  setForm({
                    ...form,
                    username:
                      e.target.value,
                  })
                }
                placeholder="Enter username"
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password:
                        e.target.value,
                    })
                  }
                  placeholder="Enter password"
                  className="w-full border rounded-lg p-3 pr-12 focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute right-4 top-3"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Remember */}
            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={
                    form.remember
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      remember:
                        e.target.checked,
                    })
                  }
                />

                <span className="text-sm">
                  Remember me
                </span>
              </label>

              /reset-password
                Forgot Password?
              </a>
            </div>

            {/* Login */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white py-3 rounded-lg font-medium"
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>

            {/* Divider */}
            <div className="flex items-center">
              <div className="flex-1 border-t"></div>

              <span className="px-3 text-sm text-slate-500">
                OR
              </span>

              <div className="flex-1 border-t"></div>
            </div>

            {/* Microsoft Login */}
            <button
              type="button"
              className="w-full border border-slate-300 py-3 rounded-lg hover:bg-slate-50"
            >
              Sign In with Microsoft
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-slate-500">
            Version 1.0.0
          </div>
        </div>
      </div>
    </div>
  );
}