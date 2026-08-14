import {
  ShieldCheck,
  Bell,
  Database,
  LockKeyhole,
  Server,
  CheckCircle2,
  User,
  KeyRound,
} from "lucide-react";

import { getCurrentUser } from "../api/auth/auth";

export default function Settings() {
  const user = getCurrentUser();

  return (
    <div className="space-y-7">

      {/* Header */}

      <section>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
          Configuration
        </p>

        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
          Settings
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Review your account, system configuration, and security controls.
        </p>
      </section>


      {/* Current user */}

      <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
              <User className="h-5 w-5 text-red-400" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                Current user
              </p>

              <h3 className="mt-1 text-sm font-semibold text-slate-200">
                {user?.username || "Unknown user"}
              </h3>
            </div>

          </div>

          <div className="flex items-center gap-2">

            <span className="rounded-full border border-red-500/10 bg-red-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-red-400">
              {user?.role || "USER"}
            </span>

          </div>

        </div>

      </section>


      {/* System status */}

      <section className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.025] p-6">

        <div className="flex items-center gap-4">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          </div>

          <div>
            <p className="text-sm font-semibold text-slate-200">
              System operational
            </p>

            <p className="mt-1 text-xs text-slate-600">
              Enterprise auditing services are connected and responding.
            </p>
          </div>

        </div>

      </section>


      {/* Configuration */}

      <section className="grid gap-4 lg:grid-cols-2">

        <SettingCard
          icon={ShieldCheck}
          title="Audit Integrity"
          description="Cryptographic verification and audit-chain protection."
        >
          <SettingRow
            label="Hash-chain verification"
            value="Enabled"
          />

          <SettingRow
            label="Digital signatures"
            value="Enabled"
          />

          <SettingRow
            label="Integrity monitoring"
            value="Active"
          />
        </SettingCard>


        <SettingCard
          icon={Bell}
          title="Security Alerts"
          description="Monitor and surface important security events."
        >
          <SettingRow
            label="Integrity violations"
            value="Enabled"
          />

          <SettingRow
            label="Critical alerts"
            value="Enabled"
          />

          <SettingRow
            label="Alert notifications"
            value="Enabled"
          />
        </SettingCard>


        <SettingCard
          icon={Database}
          title="Audit Storage"
          description="Configuration for persistent audit-event storage."
        >
          <SettingRow
            label="Primary storage"
            value="MongoDB"
          />

          <SettingRow
            label="Audit retention"
            value="Configured"
          />

          <SettingRow
            label="S3 archival"
            value="Planned"
            muted
          />
        </SettingCard>


        <SettingCard
          icon={Server}
          title="Backend Services"
          description="Current application service configuration."
        >
          <SettingRow
            label="API"
            value="Connected"
          />

          <SettingRow
            label="Authentication"
            value="JWT"
          />

          <SettingRow
            label="Environment"
            value="Development"
          />
        </SettingCard>


        <SettingCard
          icon={KeyRound}
          title="Authentication"
          description="Authentication state for the current session."
        >
          <SettingRow
            label="Authentication"
            value={user ? "Authenticated" : "Not authenticated"}
          />

          <SettingRow
            label="Session"
            value={user ? "Active" : "Inactive"}
          />

          <SettingRow
            label="Access role"
            value={user?.role || "USER"}
          />
        </SettingCard>

      </section>


      {/* Security note */}

      <section className="rounded-2xl border border-red-500/10 bg-red-500/[0.025] p-6">

        <div className="flex gap-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
            <LockKeyhole className="h-4 w-4 text-red-400" />
          </div>

          <div>

            <h3 className="text-sm font-semibold text-slate-200">
              Security configuration
            </h3>

            <p className="mt-2 max-w-3xl text-xs leading-6 text-slate-600">
              Security-sensitive configuration is managed by the backend
              service. Changes to authentication, audit integrity, and
              storage policies require appropriate administrative access.
            </p>

          </div>

        </div>

      </section>

    </div>
  );
}


/* -------------------------------- */
/* Components */
/* -------------------------------- */

function SettingCard({
  icon: Icon,
  title,
  description,
  children,
}) {
  return (
    <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

      <div className="flex items-start gap-4">

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.04]">
          <Icon className="h-4 w-4 text-slate-500" />
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-200">
            {title}
          </h3>

          <p className="mt-1 text-xs leading-5 text-slate-600">
            {description}
          </p>
        </div>

      </div>

      <div className="mt-6 divide-y divide-white/[0.04]">
        {children}
      </div>

    </section>
  );
}


function SettingRow({
  label,
  value,
  muted = false,
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-3">

      <span className="text-xs text-slate-500">
        {label}
      </span>

      <span
        className={`text-[10px] font-semibold tracking-wide ${
          muted
            ? "text-slate-700"
            : "text-emerald-400"
        }`}
      >
        {value}
      </span>

    </div>
  );
}