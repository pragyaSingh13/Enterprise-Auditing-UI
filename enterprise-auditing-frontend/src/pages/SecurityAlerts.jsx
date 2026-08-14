import {
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  ChevronRight,
  RefreshCw,
} from "lucide-react";
import { useEffect, useState } from "react";
import { verifyAuditChain } from "../api/auditApi";


export default function SecurityAlerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const loadAlerts = async () => {
    try {
      setLoading(true);
      setError("");

      const verification = await verifyAuditChain();

      console.log("Security alert verification:", verification);

      if (!verification.valid) {
        const alert = {
          id: `INTEGRITY-${verification.brokenAtEventId}`,
          severity: "CRITICAL",
          title: "Audit chain integrity violation",
          description:
            verification.message ||
            "The audit chain failed integrity verification.",
          eventId: verification.brokenAtEventId,
          actor: verification.actorId,
          action: verification.action,
          resource: verification.resourceType,
          resourceId: verification.resourceId,
          timestamp: verification.brokenAtTimestamp,
          status: "OPEN",
          failureType: verification.failureType,
          expectedHash: verification.expectedHash,
          actualHash: verification.actualHash,
        };

        setAlerts([alert]);
      } else {
        setAlerts([]);
      }
    } catch (err) {
      console.error("Failed to load security alerts:", err);
      setError(err.message || "Unable to load security alerts.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadAlerts();
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    loadAlerts();
  };

  const filteredAlerts = alerts.filter((alert) => {
    if (filter === "ALL") return true;
    return alert.severity === filter;
  });

  return (
    <div className="space-y-7">

      {/* Header */}

      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            Security
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Security Alerts
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Monitor integrity violations and security events.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-xs font-medium text-slate-400 transition hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-slate-200"
        >
          <RefreshCw
            className={`h-4 w-4 ${
              refreshing ? "animate-spin" : ""
            }`}
          />

          Refresh
        </button>

      </section>


      {/* Summary */}

      <section className="grid gap-4 sm:grid-cols-3">

        <AlertMetric
            label="Open alerts"
            value={alerts.filter((a) => a.status === "OPEN").length}
            icon={ShieldAlert}
            danger
            />

            <AlertMetric
            label="Critical"
            value={alerts.filter((a) => a.severity === "CRITICAL").length}
            icon={AlertTriangle}
            danger
            />

            <AlertMetric
            label="Resolved"
            value={alerts.filter((a) => a.status === "RESOLVED").length}
            icon={CheckCircle2}
            />

      </section>

      {filteredAlerts.length === 0 && (
  <div className="px-6 py-16 text-center">
    <CheckCircle2 className="mx-auto h-8 w-8 text-emerald-400" />

    <p className="mt-3 text-sm text-slate-400">
      No security alerts
    </p>

    <p className="mt-1 text-xs text-slate-700">
      The audit chain is currently healthy.
    </p>
  </div>
)}


      {/* Filters */}

      <section className="flex flex-wrap gap-2">

        {["ALL", "CRITICAL", "WARNING", "INFO"].map((item) => (

          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-xl px-4 py-2.5 text-[10px] font-semibold tracking-[0.12em] transition ${
              filter === item
                ? "bg-red-600 text-white shadow-lg shadow-red-900/20"
                : "border border-white/[0.06] bg-white/[0.02] text-slate-600 hover:bg-white/[0.04] hover:text-slate-300"
            }`}
          >
            {item}
          </button>

        ))}

      </section>

{loading && (
  <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-16 text-center">
    <RefreshCw className="mx-auto h-6 w-6 animate-spin text-red-500" />

    <p className="mt-4 text-sm text-slate-500">
      Checking security events...
    </p>
  </section>
)}

{error && !loading && (
  <section className="rounded-2xl border border-red-500/10 bg-red-500/[0.03] p-6">
    <div className="flex items-center gap-3">
      <ShieldAlert className="h-5 w-5 text-red-400" />

      <div>
        <p className="text-sm font-semibold text-red-400">
          Unable to load security alerts
        </p>

        <p className="mt-1 text-xs text-slate-600">
          {error}
        </p>
      </div>
    </div>
  </section>
)}
      {/* Alerts */}

    {/* Alerts */}

{!loading && !error && (
  <section className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">

          <div>
            <span className="text-sm font-medium text-slate-300">
              Active security events
            </span>

            <span className="ml-2 text-xs text-slate-600">
              {filteredAlerts.length} alerts
            </span>
          </div>

          <span className="flex items-center gap-2 text-[10px] text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
            Monitoring
          </span>

        </div>


        <div className="divide-y divide-white/[0.035]">

          {filteredAlerts.map((alert) => (

            <button
              key={alert.id}
              onClick={() => setSelectedAlert(alert)}
              className="group flex w-full items-center gap-5 px-6 py-5 text-left transition hover:bg-red-500/[0.025]"
            >

              {/* Icon */}

              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  alert.severity === "CRITICAL"
                    ? "bg-red-500/10"
                    : alert.severity === "WARNING"
                    ? "bg-amber-500/10"
                    : "bg-emerald-500/10"
                }`}
              >
                {alert.severity === "CRITICAL" ? (
                  <ShieldAlert className="h-5 w-5 text-red-400" />
                ) : alert.severity === "WARNING" ? (
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                ) : (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                )}
              </div>


              {/* Main */}

              <div className="min-w-0 flex-1">

                <div className="flex flex-wrap items-center gap-2">

                  <span className="text-sm font-medium text-slate-300">
                    {alert.title}
                  </span>

                  <SeverityBadge severity={alert.severity} />

                  <StatusBadge status={alert.status} />

                </div>

                <p className="mt-1 text-xs text-slate-600">
                  {alert.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">

                  <span className="font-mono text-[10px] text-slate-700">
                    {alert.eventId}
                  </span>

                  <span className="text-[10px] text-slate-700">
                    {alert.actor}
                  </span>

                  <span className="text-[10px] text-slate-700">
                    {alert.resource}
                  </span>

                </div>

              </div>


              {/* Time */}

              <div className="hidden items-center gap-2 text-[10px] text-slate-700 md:flex">

                <Clock3 className="h-3.5 w-3.5" />

                {formatTimestamp(alert.timestamp)}

              </div>


              <ChevronRight className="h-4 w-4 shrink-0 text-slate-700 transition group-hover:text-red-400" />

            </button>

          ))}

        </div>

      </section>
)}

      {/* Detail panel */}

      {selectedAlert && (
        <AlertDetails
          alert={selectedAlert}
          onClose={() => setSelectedAlert(null)}
        />
      )}

    </div>
  );
}


/* -------------------------------- */
/* Components */
/* -------------------------------- */

function AlertMetric({
  label,
  value,
  icon: Icon,
  danger = false,
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">

      <div className="flex items-center justify-between">

        <span className="text-xs text-slate-600">
          {label}
        </span>

        <Icon
          className={`h-4 w-4 ${
            danger
              ? "text-red-400"
              : "text-emerald-400"
          }`}
        />

      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-200">
        {value}
      </p>

    </div>
  );
}


function SeverityBadge({ severity }) {
  const styles = {
    CRITICAL:
      "border-red-500/10 bg-red-500/10 text-red-400",

    WARNING:
      "border-amber-500/10 bg-amber-500/10 text-amber-400",

    INFO:
      "border-emerald-500/10 bg-emerald-500/10 text-emerald-400",
  };

  return (
    <span
      className={`rounded-full border px-2 py-1 text-[9px] font-semibold tracking-wide ${styles[severity]}`}
    >
      {severity}
    </span>
  );
}


function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full border px-2 py-1 text-[9px] font-semibold tracking-wide ${
        status === "OPEN"
          ? "border-red-500/10 bg-red-500/[0.05] text-red-400"
          : "border-white/[0.06] bg-white/[0.02] text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}


function AlertDetails({ alert, onClose }) {
  return (
    <div className="rounded-2xl border border-red-500/10 bg-red-500/[0.025] p-6">

      <div className="flex items-start justify-between gap-5">

        <div className="flex gap-4">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
            <ShieldAlert className="h-5 w-5 text-red-400" />
          </div>

          <div>

            <div className="flex flex-wrap items-center gap-2">

              <h3 className="text-sm font-semibold text-slate-200">
                {alert.title}
              </h3>

              <SeverityBadge severity={alert.severity} />

            </div>

            <p className="mt-1 text-xs text-slate-600">
              {alert.description}
            </p>

          </div>

        </div>

        <button
          onClick={onClose}
          className="text-xs text-slate-600 transition hover:text-slate-300"
        >
          Close
        </button>

      </div>


      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

        <DetailItem label="Event ID" value={alert.eventId} />

        <DetailItem label="Actor" value={alert.actor} />

        <DetailItem label="Resource" value={alert.resource} />

        <DetailItem label="Resource ID" value={alert.resourceId} />

        <DetailItem label="Status" value={alert.status} />

        <DetailItem
          label="Timestamp"
          value={formatTimestamp(alert.timestamp)}
        />

      </div>

    </div>
  );
}


function DetailItem({ label, value }) {
  return (
    <div>

      <p className="text-[10px] uppercase tracking-[0.15em] text-slate-700">
        {label}
      </p>

      <p className="mt-1.5 break-all font-mono text-xs text-slate-400">
        {value}
      </p>

    </div>
  );
}


function formatTimestamp(timestamp) {
  return new Date(timestamp).toLocaleString();
}