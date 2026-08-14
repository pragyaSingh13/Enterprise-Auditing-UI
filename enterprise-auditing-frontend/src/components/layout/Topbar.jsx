
import { CheckCircle2 } from "lucide-react";
import { getCurrentUser } from "../../api/auth/auth";

export default function Topbar() {
  const user = getCurrentUser();

  return (
    <header className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-white/[0.06] bg-[#08090c]/85 px-8 backdrop-blur-xl">

      {/* Left */}

      <div>
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-600">
          Enterprise Audit Platform
        </p>

        <h1 className="mt-1 text-sm font-semibold text-slate-200">
          Compliance Console
        </h1>
      </div>


      {/* Right */}

      <div className="flex items-center gap-3">

        {/* API status */}

        <div className="flex items-center gap-2 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.035] px-3 py-2">

          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />

          <span className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400">
            API Connected
          </span>

        </div>


        {/* Environment */}

        <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2">

          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Development
          </span>

        </div>


        {/* Current user */}

        <div className="ml-1 border-l border-white/[0.06] pl-4">

          <p className="text-sm font-medium text-slate-200">
            {user?.username || "User"}
          </p>

          <p className="mt-0.5 text-[10px] tracking-wider text-slate-600">
            ACTIVE SESSION
          </p>

        </div>

      </div>

    </header>
  );
}
