import {
  AlertTriangle,
  ShieldAlert,
  CheckCircle2,
  Clock3,
  ChevronRight,
  X,
  Activity,
} from "lucide-react";

import { useState } from "react";

const alerts = [
  {
    id: "alert-9812",
    severity: "CRITICAL",
    type: "HASH_CHAIN_FAILURE",
    title: "Audit chain integrity failure",
    description:
      "The audit chain verification detected a broken previous-hash link.",
    eventId: "evt-192a83",
    timestamp: "2026-08-13T14:21:16Z",
    status: "OPEN",
    details:
      "The previousHash stored on the event does not match the eventHash of the preceding audit record.",
  },
  {
    id: "alert-7719",
    severity: "CRITICAL",
    type: "SIGNATURE_FAILURE",
    title: "Digital signature verification failed",
    description:
      "An audit event failed cryptographic signature verification.",
    eventId: "evt-5512aa",
    timestamp: "2026-08-13T11:42:08Z",
    status: "RESOLVED",
    details:
      "The stored digital signature could not be validated against the canonical event representation.",
  },
  {
    id: "alert-4421",
    severity: "CRITICAL",
    type: "VERIFICATION_FAILURE",
    title: "Audit chain verification failed",
    description:
      "A full integrity verification operation reported a failure.",
    eventId: "evt-73b921",
    timestamp: "2026-08-12T18:17:44Z",
    status: "RESOLVED",
    details:
      "The verification service stopped at the affected event and reported the integrity violation.",
  },
];

function formatDate(timestamp) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function SeverityBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-red-500/15 bg-red-500/10 px-2 py-1 text-[10px] font-semibold tracking-wide text-red-400">
      <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
      CRITICAL
    </span>
  );
}

function StatusBadge({ status }) {
  const resolved = status === "RESOLVED";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 text-[10px] font-semibold tracking-wide ${
        resolved
          ? "border-emerald-500/10 bg-emerald-500/10 text-emerald-400"
          : "border-red-500/10 bg-red-500/10 text-red-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          resolved ? "bg-emerald-400" : "bg-red-400"
        }`}
      />

      {status}
    </span>
  );
}

function AlertDetails({ alert, onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex justify-end bg-black/60 backdrop-blur-sm">

      <div className="h-full w-full max-w-xl overflow-y-auto border-l border-white/[0.07] bg-[#0b0c10] shadow-2xl">

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.06] bg-[#0b0c10]/95 px-6 py-5 backdrop-blur-xl">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-red-500">
              Security Alert
            </p>

            <h2 className="mt-1 text-lg font-semibold text-slate-100">
              Alert details
            </h2>
          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.06] text-slate-500 transition hover:bg-white/[0.04] hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>

        </div>

        <div className="space-y-6 p-6">

          {/* Critical banner */}

          <div className="rounded-2xl border border-red-500/15 bg-red-500/[0.04] p-5">

            <div className="flex gap-4">

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10">

                <ShieldAlert className="h-5 w-5 text-red-400" />

              </div>

              <div>

                <div className="flex items-center gap-3">
                  <SeverityBadge />
                  <StatusBadge status={alert.status} />
                </div>

                <h3 className="mt-3 text-base font-semibold text-slate-200">
                  {alert.title}
                </h3>

                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {alert.description}
                </p>

              </div>

            </div>

          </div>

          {/* Information */}

          <div>

            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Alert information
            </p>

            <div className="overflow-hidden rounded-2xl border border-white/[0.06]">

              {[
                ["Alert ID", alert.id],
                ["Alert type", alert.type],
                ["Event ID", alert.eventId],
                ["Detected", formatDate(alert.timestamp)],
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="flex border-b border-white/[0.04] last:border-b-0"
                >

                  <div className="w-32 bg-white/[0.015] px-4 py-3 text-xs text-slate-600">
                    {label}
                  </div>

                  <div className="px-4 py-3 font-mono text-xs text-slate-400">
                    {value}
                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Explanation */}

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">

            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Detection details
            </p>

            <p className="mt-3 text-xs leading-6 text-slate-500">
              {alert.details}
            </p>

          </div>

          {/* Response */}

          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">

            <div className="flex items-center gap-3">

              <Activity className="h-4 w-4 text-slate-500" />

              <div>

                <p className="text-xs font-medium text-slate-300">
                  Recommended response
                </p>

                <p className="mt-1 text-xs leading-5 text-slate-600">
                  Investigate the affected event and run a complete
                  audit chain verification.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default function Alerts() {
  const [selectedAlert, setSelectedAlert] = useState(null);

  const openAlerts = alerts.filter(
    (alert) => alert.status === "OPEN"
  ).length;

  return (
    <div className="space-y-7">

      {/* Header */}

      <section className="flex items-end justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            Security
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Security Alerts
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Serious integrity and audit-system events requiring attention.
          </p>

        </div>

      </section>


      {/* Summary */}

      <section className="grid gap-4 md:grid-cols-3">

        <SummaryCard
          label="Open alerts"
          value={openAlerts}
          icon={ShieldAlert}
          critical
        />

        <SummaryCard
          label="Resolved"
          value={alerts.length - openAlerts}
          icon={CheckCircle2}
        />

        <SummaryCard
          label="Total incidents"
          value={alerts.length}
          icon={AlertTriangle}
        />

      </section>


      {/* Alert list */}

      <section className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">

        <div className="border-b border-white/[0.06] px-6 py-4">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm font-medium text-slate-300">
                Security incidents
              </p>

              <p className="mt-1 text-xs text-slate-700">
                Only critical system events are shown.
              </p>

            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-600">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              {openAlerts} requiring attention
            </div>

          </div>

        </div>


        <div>

          {alerts.map((alert) => (

            <button
              key={alert.id}
              onClick={() => setSelectedAlert(alert)}
              className="group flex w-full items-center gap-5 border-b border-white/[0.04] px-6 py-5 text-left transition last:border-b-0 hover:bg-red-500/[0.025]"
            >

              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  alert.status === "OPEN"
                    ? "bg-red-500/10"
                    : "bg-white/[0.04]"
                }`}
              >

                {alert.status === "OPEN" ? (
                  <ShieldAlert className="h-5 w-5 text-red-400" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                )}

              </div>


              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <h3 className="text-sm font-medium text-slate-300">
                    {alert.title}
                  </h3>

                  <SeverityBadge />

                  <StatusBadge status={alert.status} />

                </div>

                <p className="mt-1.5 truncate text-xs text-slate-600">
                  {alert.description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-[10px] text-slate-700">

                  <span className="font-mono">
                    {alert.eventId}
                  </span>

                  <span className="flex items-center gap-1.5">
                    <Clock3 className="h-3 w-3" />
                    {formatDate(alert.timestamp)}
                  </span>

                </div>

              </div>


              <ChevronRight className="h-4 w-4 shrink-0 text-slate-700 transition group-hover:translate-x-0.5 group-hover:text-red-400" />

            </button>

          ))}

        </div>

      </section>


      {/* Empty state philosophy */}

      <section className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-5">

        <div className="flex gap-3">

          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />

          <div>

            <p className="text-xs font-medium text-emerald-300">
              Alerts are intentionally limited
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-600">
              Routine audit activity does not generate alerts.
              Notifications are reserved for serious integrity or
              processing failures that require investigation.
            </p>

          </div>

        </div>

      </section>


      {selectedAlert && (
        <AlertDetails
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
        />
      )}

    </div>
  );
}


function SummaryCard({
  label,
  value,
  icon: Icon,
  critical = false,
}) {
  return (
    <div
      className={`rounded-2xl border p-5 ${
        critical
          ? "border-red-500/10 bg-red-500/[0.025]"
          : "border-white/[0.06] bg-white/[0.02]"
      }`}
    >

      <div className="flex items-center justify-between">

        <span className="text-xs text-slate-600">
          {label}
        </span>

        <Icon
          className={`h-4 w-4 ${
            critical
              ? "text-red-400"
              : "text-slate-600"
          }`}
        />

      </div>

      <p
        className={`mt-4 text-2xl font-semibold tracking-tight ${
          critical
            ? "text-red-400"
            : "text-slate-200"
        }`}
      >
        {value}
      </p>

    </div>
  );
}