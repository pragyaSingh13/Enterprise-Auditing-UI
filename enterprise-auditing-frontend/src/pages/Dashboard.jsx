
import {
  Activity,
  ShieldCheck,
  AlertTriangle,
  ArrowUpRight,
  Clock3,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAuditEvents,
  searchAuditEvents,
  verifyAuditChain,
} from "../api/auditApi";


function StatCard({
  title,
  value,
  description,
  icon: Icon,
  trend,
  danger = false,
}) {
  return (
    <div
      className={[
        "group relative overflow-hidden rounded-2xl border p-5 transition-all",
        danger
          ? "border-red-500/10 bg-red-500/[0.025] hover:border-red-500/20"
          : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.1] hover:bg-white/[0.03]",
      ].join(" ")}
    >
      <div
        className={[
          "absolute -right-8 -top-8 h-24 w-24 rounded-full blur-3xl",
          danger ? "bg-red-600/10" : "bg-red-600/[0.04]",
        ].join(" ")}
      />

      <div className="relative">

        <div className="flex items-center justify-between">

          <div
            className={[
              "flex h-10 w-10 items-center justify-center rounded-xl",
              danger
                ? "bg-red-500/10 text-red-400"
                : "bg-red-500/[0.07] text-red-400",
            ].join(" ")}
          >
            <Icon className="h-5 w-5" />
          </div>

          {trend && (
            <span className="flex items-center gap-1 text-xs text-emerald-400">
              <ArrowUpRight className="h-3 w-3" />
              {trend}
            </span>
          )}

        </div>

        <div className="mt-5">

          <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
            {title}
          </p>

          <p
            className={[
              "mt-1 text-3xl font-semibold tracking-tight",
              danger ? "text-red-400" : "text-slate-100",
            ].join(" ")}
          >
            {value}
          </p>

          <p className="mt-1 text-xs text-slate-600">
            {description}
          </p>

        </div>

      </div>
    </div>
  );
}


function ActionBadge({ action }) {
  const styles = {
    CREATE: "bg-emerald-400/10 text-emerald-300",
    UPDATE: "bg-red-400/10 text-red-300",
    DELETE: "bg-red-500/15 text-red-400",
  };

  return (
    <span
      className={[
        "rounded-md px-2 py-1 text-[10px] font-semibold tracking-wide",
        styles[action] || "bg-white/10 text-slate-400",
      ].join(" ")}
    >
      {action}
    </span>
  );
}


function formatRelativeTime(timestamp) {
  if (!timestamp) {
    return "Unknown";
  }

  const date = new Date(timestamp);
  const now = new Date();

  const diffMs = now - date;
  const diffSeconds = Math.floor(diffMs / 1000);

  if (diffSeconds < 60) {
    return "Just now";
  }

  const diffMinutes = Math.floor(diffSeconds / 60);

  if (diffMinutes < 60) {
    return `${diffMinutes} min ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);

  if (diffHours < 24) {
    return `${diffHours} hr ago`;
  }

  const diffDays = Math.floor(diffHours / 24);

  if (diffDays === 1) {
    return "Yesterday";
  }

  return `${diffDays} days ago`;
}


function getDayLabel(date) {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
  });
}


function getStartOfDay(date) {
  const result = new Date(date);

  result.setHours(0, 0, 0, 0);

  return result;
}


function toIso(date) {
  return date.toISOString();
}


export default function Dashboard() {

  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalEvents: 0,
    eventsToday: 0,
    integrityValid: null,
    verifiedEvents: 0,
    integrityFailures: 0,
  });

  const [activityData, setActivityData] = useState([]);

  const [recentEvents, setRecentEvents] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);


  useEffect(() => {

    let cancelled = false;


    async function loadDashboard() {

      try {

        setLoading(true);
        setError(null);


        /*
         * Load the first page of audit events.
         *
         * totalElements comes from Spring's Page response,
         * while content gives us the latest events.
         */

        const eventsResponse = await getAuditEvents(0, 20);


        /*
         * Verify the cryptographic chain.
         */

        const verificationResponse = await verifyAuditChain();


        /*
         * Build today's date range.
         */

        const now = new Date();

        const todayStart = getStartOfDay(now);


        /*
         * Search today's events.
         *
         * We only need the Page metadata here because
         * totalElements gives us the count.
         */

        const todayResponse = await searchAuditEvents({
          from: toIso(todayStart),
          to: toIso(now),
          page: 0,
          size: 1,
        });


        /*
         * Build the last-seven-days chart.
         */

        const chartPromises = [];

        for (let i = 6; i >= 0; i--) {

          const day = new Date(todayStart);

          day.setDate(day.getDate() - i);

          const nextDay = new Date(day);

          nextDay.setDate(nextDay.getDate() + 1);


          chartPromises.push(
            searchAuditEvents({
              from: toIso(day),
              to: toIso(nextDay),
              page: 0,
              size: 1,
            }).then((response) => ({
              day: getDayLabel(day),
              events: response.totalElements || 0,
            }))
          );

        }


        const chartResults = await Promise.all(chartPromises);


        if (cancelled) {
          return;
        }


        /*
         * Normalize recent events for the UI.
         */

        const recent = (eventsResponse.content || []).map((event) => ({
          ...event,
          actor: event.actorId,
          resource: event.resourceType,
          time: formatRelativeTime(event.timestamp),
        }));


        setDashboard({
          totalEvents: eventsResponse.totalElements || 0,
          eventsToday: todayResponse.totalElements || 0,
          integrityValid: verificationResponse.valid,
          verifiedEvents: verificationResponse.verifiedEvents || 0,
          integrityFailures: verificationResponse.valid
            ? 0
            : 1,
        });


        setRecentEvents(recent);

        setActivityData(chartResults);


      } catch (err) {

        console.error("Failed to load dashboard:", err);

        if (!cancelled) {
          setError(
            "Unable to load dashboard data."
          );
        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }

      }

    }


    loadDashboard();


    return () => {
      cancelled = true;
    };

  }, []);


  const integrityValid = dashboard.integrityValid === true;


  if (loading) {

    return (
      <div className="flex min-h-[60vh] items-center justify-center">

        <div className="text-center">

          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-slate-700 border-t-red-500" />

          <p className="mt-4 text-sm text-slate-500">
            Loading audit infrastructure...
          </p>

        </div>

      </div>
    );

  }


  if (error) {

    return (
      <div className="space-y-6">

        <section>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            System Overview
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Audit infrastructure
          </h2>

        </section>


        <div className="rounded-2xl border border-red-500/10 bg-red-500/[0.025] p-6">

          <p className="text-sm font-medium text-red-400">
            Dashboard unavailable
          </p>

          <p className="mt-2 text-xs text-slate-600">
            {error}
          </p>

        </div>

      </div>
    );

  }


  return (
    <div className="space-y-8">

      {/* Header */}

      <section className="flex items-end justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            System Overview
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Audit infrastructure
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Monitor your organization's audit activity and integrity.
          </p>

        </div>


        <div
          className={[
            "hidden items-center gap-2 rounded-xl border px-4 py-2.5 md:flex",
            integrityValid
              ? "border-emerald-500/10 bg-emerald-500/[0.035]"
              : "border-red-500/10 bg-red-500/[0.035]",
          ].join(" ")}
        >

          <span
            className={[
              "h-2 w-2 rounded-full",
              integrityValid
                ? "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
                : "bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.7)]",
            ].join(" ")}
          />

          <span
            className={[
              "text-xs font-medium",
              integrityValid
                ? "text-emerald-300"
                : "text-red-300",
            ].join(" ")}
          >
            {integrityValid
              ? "All systems operational"
              : "Integrity violation detected"}
          </span>

        </div>

      </section>


      {/* Stats */}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total audit events"
          value={dashboard.totalEvents.toLocaleString()}
          description="All recorded events"
          icon={Activity}
        />

        <StatCard
          title="Events today"
          value={dashboard.eventsToday.toLocaleString()}
          description="Events recorded today"
          icon={Clock3}
        />

        <StatCard
          title="Chain integrity"
          value={
            integrityValid
              ? "100%"
              : "FAILED"
          }
          description={
            integrityValid
              ? `${dashboard.verifiedEvents.toLocaleString()} events verified`
              : `${dashboard.verifiedEvents.toLocaleString()} events verified`
          }
          icon={ShieldCheck}
          danger={!integrityValid}
        />

        <StatCard
          title="Integrity failures"
          value={dashboard.integrityFailures.toLocaleString()}
          description={
            integrityValid
              ? "No active incidents"
              : "Integrity violation detected"
          }
          icon={AlertTriangle}
          danger
        />

      </section>


      {/* Main monitoring row */}

      <section className="grid gap-5 xl:grid-cols-[1fr_350px]">


        {/* Activity chart */}

        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                Event throughput
              </p>

              <h3 className="mt-1 text-lg font-semibold text-slate-200">
                Audit activity
              </h3>

              <p className="mt-1 text-xs text-slate-600">
                Events processed over the last 7 days
              </p>

            </div>

            <div className="rounded-lg border border-white/[0.06] px-3 py-1.5 text-xs text-slate-500">
              Last 7 days
            </div>

          </div>


          <div className="mt-6 h-[290px]">

            <ResponsiveContainer width="100%" height="100%">

              <AreaChart data={activityData}>

                <defs>

                  <linearGradient
                    id="auditGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >

                    <stop
                      offset="0%"
                      stopColor="#ef4444"
                      stopOpacity={0.18}
                    />

                    <stop
                      offset="100%"
                      stopColor="#ef4444"
                      stopOpacity={0}
                    />

                  </linearGradient>

                </defs>


                <CartesianGrid
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />


                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#475569",
                    fontSize: 11,
                  }}
                />


                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fill: "#475569",
                    fontSize: 11,
                  }}
                />


                <Tooltip
                  contentStyle={{
                    background: "#101116",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    color: "#e2e8f0",
                    fontSize: "12px",
                  }}
                />


                <Area
                  type="monotone"
                  dataKey="events"
                  stroke="#ef4444"
                  strokeWidth={2}
                  fill="url(#auditGradient)"
                />

              </AreaChart>

            </ResponsiveContainer>

          </div>

        </div>


        {/* Integrity */}

        <div
          className={[
            "relative overflow-hidden rounded-2xl border p-6",
            integrityValid
              ? "border-emerald-500/10 bg-emerald-500/[0.025]"
              : "border-red-500/10 bg-red-500/[0.025]",
          ].join(" ")}
        >

          <div
            className={[
              "absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl",
              integrityValid
                ? "bg-emerald-500/[0.05]"
                : "bg-red-500/[0.05]",
            ].join(" ")}
          />


          <div className="relative">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
                  Security
                </p>

                <h3 className="mt-1 text-lg font-semibold text-slate-200">
                  Chain integrity
                </h3>

              </div>


              <div
                className={[
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  integrityValid
                    ? "bg-emerald-500/10"
                    : "bg-red-500/10",
                ].join(" ")}
              >

                <ShieldCheck
                  className={[
                    "h-5 w-5",
                    integrityValid
                      ? "text-emerald-400"
                      : "text-red-400",
                  ].join(" ")}
                />

              </div>

            </div>


            <div className="mt-10">

              <div className="flex items-center gap-3">

                <span
                  className={[
                    "h-3 w-3 rounded-full",
                    integrityValid
                      ? "bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.8)]"
                      : "bg-red-400 shadow-[0_0_14px_rgba(248,113,113,0.8)]",
                  ].join(" ")}
                />

                <span
                  className={[
                    "text-2xl font-semibold",
                    integrityValid
                      ? "text-emerald-300"
                      : "text-red-300",
                  ].join(" ")}
                >
                  {integrityValid ? "VALID" : "VIOLATION"}
                </span>

              </div>


              <p className="mt-3 text-sm leading-6 text-slate-500">

                {integrityValid
                  ? "Hash-chain and digital-signature verification completed successfully."
                  : "The audit chain contains an integrity violation requiring investigation."}

              </p>

            </div>


            <div className="mt-8 space-y-4 border-t border-white/[0.06] pt-5">

              <div className="flex items-center justify-between text-sm">

                <span className="text-slate-600">
                  Events verified
                </span>

                <span className="font-medium text-slate-300">
                  {dashboard.verifiedEvents.toLocaleString()}
                </span>

              </div>


              <div className="flex items-center justify-between text-sm">

                <span className="text-slate-600">
                  Hash failures
                </span>

                <span
                  className={[
                    "font-medium",
                    integrityValid
                      ? "text-emerald-400"
                      : "text-red-400",
                  ].join(" ")}
                >
                  {integrityValid ? "0" : "1"}
                </span>

              </div>


              <div className="flex items-center justify-between text-sm">

                <span className="text-slate-600">
                  Signature failures
                </span>

                <span className="font-medium text-emerald-400">
                  0
                </span>

              </div>

            </div>


            <button
              onClick={() => navigate("/integrity")}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] py-2.5 text-xs font-medium text-slate-400 transition hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-slate-200"
            >

              <ShieldCheck className="h-4 w-4" />

              Verify chain

            </button>

          </div>

        </div>

      </section>


      {/* Recent events */}

      <section className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">

        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-5">

          <div>

            <p className="text-xs font-medium uppercase tracking-wider text-slate-600">
              Live activity
            </p>

            <h3 className="mt-1 text-lg font-semibold text-slate-200">
              Recent audit events
            </h3>

          </div>


          <button
            onClick={() => navigate("/audit-logs")}
            className="text-xs font-medium text-red-400 transition hover:text-red-300"
          >
            View all →
          </button>

        </div>


        <div className="overflow-x-auto">

          <table className="w-full min-w-[700px] text-left">

            <thead>

              <tr className="border-b border-white/[0.04] text-[10px] uppercase tracking-[0.16em] text-slate-700">

                <th className="px-6 py-4 font-medium">
                  Actor
                </th>

                <th className="px-6 py-4 font-medium">
                  Action
                </th>

                <th className="px-6 py-4 font-medium">
                  Resource
                </th>

                <th className="px-6 py-4 font-medium">
                  Resource ID
                </th>

                <th className="px-6 py-4 text-right font-medium">
                  Time
                </th>

              </tr>

            </thead>


            <tbody>

              {recentEvents.map((event) => (

                <tr
                  key={event.id}
                  className="border-b border-white/[0.035] transition hover:bg-white/[0.02]"
                >

                  <td className="px-6 py-4">

                    <span className="text-sm font-medium text-slate-300">
                      {event.actor}
                    </span>

                  </td>


                  <td className="px-6 py-4">

                    <ActionBadge
                      action={event.action}
                    />

                  </td>


                  <td className="px-6 py-4 text-sm text-slate-500">
                    {event.resource}
                  </td>


                  <td className="px-6 py-4 font-mono text-xs text-slate-600">
                    {event.resourceId}
                  </td>


                  <td className="px-6 py-4 text-right text-xs text-slate-600">
                    {event.time}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>


          {recentEvents.length === 0 && (

            <div className="px-6 py-12 text-center">

              <p className="text-sm text-slate-600">
                No audit events available.
              </p>

            </div>

          )}

        </div>

      </section>

    </div>
  );
}
