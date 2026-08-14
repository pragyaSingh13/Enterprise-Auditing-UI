import {
  LayoutDashboard,
  ShieldCheck,
  ShieldAlert,
  Settings,
  FileText,
  Hexagon,
  LogOut,
} from "lucide-react";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  getCurrentUser,
  logout,
} from "../../api/auth/auth";


const navigation = [
  {
    label: "Dashboard",
    path: "/",
    icon: LayoutDashboard,
  },
  {
    label: "Audit Logs",
    path: "/audit-logs",
    icon: FileText,
  },
  {
    label: "Integrity",
    path: "/integrity",
    icon: ShieldCheck,
  },
  {
    label: "Security Alerts",
    path: "/alerts",
    icon: ShieldAlert,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: Settings,
  },
];


export default function Sidebar() {

  const navigate = useNavigate();

  const user = getCurrentUser();


  const handleLogout = () => {

    logout();

    navigate("/login", {
      replace: true,
    });

  };


  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/[0.06] bg-[#08090c]">

      {/* Brand */}

      <div className="flex h-20 items-center gap-3 border-b border-white/[0.06] px-6">

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600/10 ring-1 ring-red-500/20">

          <Hexagon className="h-5 w-5 text-red-500" />

        </div>

        <div>

          <div className="text-sm font-bold tracking-[0.08em] text-slate-100">
            ENTERPRISE
          </div>

          <div className="text-[10px] font-medium tracking-[0.18em] text-slate-600">
            AUDIT PLATFORM
          </div>

        </div>

      </div>


      {/* Navigation */}

      <nav className="flex-1 px-3 py-7">

        <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-600">
          Workspace
        </p>


        <div className="space-y-1">

          {navigation.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  [
                    "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all",
                    isActive
                      ? "bg-red-500/[0.08] text-red-400 ring-1 ring-red-500/10"
                      : "text-slate-500 hover:bg-white/[0.035] hover:text-slate-200",
                  ].join(" ")
                }
              >

                <Icon className="h-[18px] w-[18px]" />

                <span>
                  {item.label}
                </span>

              </NavLink>
            );

          })}

        </div>

      </nav>


      {/* Bottom section */}

      <div className="border-t border-white/[0.06] p-4">

        {/* System status */}

        <div className="rounded-xl border border-emerald-500/10 bg-emerald-500/[0.035] p-3">

          <div className="flex items-center gap-2">

            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />

            <span className="text-xs font-medium text-emerald-300">
              System Operational
            </span>

          </div>

          <p className="mt-1 text-[11px] text-slate-600">
            All audit services healthy
          </p>

        </div>


        {/* Current user */}

        <div className="mt-4 border-t border-white/[0.05] pt-4">

          <div className="mb-3 flex items-center gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-red-500/10">

              <span className="text-xs font-semibold text-red-400">
                {user.username?.charAt(0)?.toUpperCase() || "U"}
              </span>

            </div>


            <div className="min-w-0 flex-1">

              <p className="truncate text-xs font-medium text-slate-300">
                {user.username || "User"}
              </p>

              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-600">
                {user.role || "USER"}
              </p>

            </div>

          </div>


          {/* Logout */}

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs text-slate-500 transition hover:bg-red-500/[0.05] hover:text-red-400"
          >

            <LogOut className="h-4 w-4" />

            Sign out

          </button>

        </div>

      </div>

    </aside>
  );
}