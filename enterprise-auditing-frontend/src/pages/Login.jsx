import {
  ShieldCheck,
  LockKeyhole,
  User,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:8080/api/v1/auth/login";

export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          password,
        }),
      });

      if (!response.ok) {
        let message = "Invalid username or password.";

        try {
          const data = await response.json();

          if (data.message) {
            message = data.message;
          }
        } catch {
          // Keep default message
        }

        throw new Error(message);
      }

      const data = await response.json();

      console.log("Login response:", data);

      /*
       * Backend returns:
       *
       * {
       *   token,
       *   username,
       *   role
       * }
       */

      localStorage.setItem("token", data.token);
      localStorage.setItem("username", data.username);
      localStorage.setItem("role", data.role);

      navigate("/");
    } catch (err) {
      console.error("Login failed:", err);

      setError(
        err.message || "Unable to connect to authentication service."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090c] text-slate-100">

      <div className="flex min-h-screen items-center justify-center px-6 py-12">

        <div className="w-full max-w-md">

          {/* Brand */}

          <div className="mb-8 text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/10 bg-red-500/10 shadow-lg shadow-red-950/20">

              <ShieldCheck className="h-7 w-7 text-red-400" />

            </div>

            <h1 className="mt-5 text-2xl font-semibold tracking-tight text-slate-100">
              Enterprise Auditing
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Secure audit and integrity monitoring platform
            </p>

          </div>


          {/* Login card */}

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-7 shadow-2xl shadow-black/20">

            <div className="mb-7">

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
                Authentication
              </p>

              <h2 className="mt-2 text-xl font-semibold text-slate-200">
                Sign in
              </h2>

              <p className="mt-1.5 text-xs text-slate-600">
                Access the enterprise audit console.
              </p>

            </div>


            {/* Error */}

            {error && (
              <div className="mb-5 flex gap-3 rounded-xl border border-red-500/10 bg-red-500/[0.04] p-4">

                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />

                <div>
                  <p className="text-xs font-medium text-red-400">
                    Authentication failed
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-slate-600">
                    {error}
                  </p>
                </div>

              </div>
            )}


            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Username */}

              <div>

                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
                  Username
                </label>

                <div className="relative">

                  <User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" />

                  <input
                    type="text"
                    value={username}
                    onChange={(event) =>
                      setUsername(event.target.value)
                    }
                    placeholder="Enter username"
                    autoComplete="username"
                    required
                    className="h-11 w-full rounded-xl border border-white/[0.06] bg-black/20 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-700 transition focus:border-red-500/30 focus:ring-1 focus:ring-red-500/10"
                  />

                </div>

              </div>


              {/* Password */}

              <div>

                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-600">
                  Password
                </label>

                <div className="relative">

                  <LockKeyhole className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-700" />

                  <input
                    type="password"
                    value={password}
                    onChange={(event) =>
                      setPassword(event.target.value)
                    }
                    placeholder="Enter password"
                    autoComplete="current-password"
                    required
                    className="h-11 w-full rounded-xl border border-white/[0.06] bg-black/20 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-700 transition focus:border-red-500/30 focus:ring-1 focus:ring-red-500/10"
                  />

                </div>

              </div>


              {/* Submit */}

              <button
                type="submit"
                disabled={loading}
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-red-600 text-xs font-semibold text-white shadow-lg shadow-red-950/20 transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in

                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}

              </button>

            </form>

          </div>


          {/* Footer */}

          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-700">

            <LockKeyhole className="h-3 w-3" />

            Authentication secured by JWT

          </div>

        </div>

      </div>

    </div>
  );
}