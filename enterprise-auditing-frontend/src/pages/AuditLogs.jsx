import {
  Search,
  SlidersHorizontal,
  Download,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  X,
  Copy,
  Check,
} from "lucide-react";
import { useEffect } from "react";
import { getAuditEvents } from "../api/auditApi";
import { useMemo, useState } from "react";
import EventDetails from "../components/audit/EventDetails";

const auditEvents = [
  {
    id: "evt-8f3a91",
    actorId: "admin",
    action: "UPDATE",
    resourceType: "PATIENT_RECORD",
    resourceId: "patient-4821",
    reason: "Corrected phone number",
    timestamp: "2026-08-13T14:32:08Z",
    eventHash:
      "a91d8c4f29e7b8f1c0d9a31e5a77b29f6d42c8a1",
    previousHash:
      "72bc91e0a83d42b9c1f72a1e8d90c421",
    digitalSignature:
      "MEUCIQD9x8K2a4f8d9e7b6c5a4f3e2d1c0...",
  },
  {
    id: "evt-73b921",
    actorId: "john.smith",
    action: "CREATE",
    resourceType: "INVOICE",
    resourceId: "invoice-8291",
    reason: "New customer invoice",
    timestamp: "2026-08-13T14:29:41Z",
    eventHash:
      "72bc91e0a83d42b9c1f72a1e8d90c421",
    previousHash:
      "c82d7f9a11a4e5b6c7d8e9f012345678",
    digitalSignature:
      "MEYCIQDj83j29f8d7a6c5b4e3d2c1...",
  },
  {
    id: "evt-192a83",
    actorId: "alice",
    action: "DELETE",
    resourceType: "ACCOUNT",
    resourceId: "account-1928",
    reason: "Account closure requested",
    timestamp: "2026-08-13T14:21:16Z",
    eventHash:
      "c82d7f9a11a4e5b6c7d8e9f012345678",
    previousHash:
      "a19382b7c8d9e0f123456789abcdef01",
    digitalSignature:
      "MEQCIFk29d8f7a6b5c4d3e2f1...",
  },
  {
    id: "evt-5512aa",
    actorId: "admin",
    action: "UPDATE",
    resourceType: "USER_PROFILE",
    resourceId: "user-5512",
    reason: "Updated contact information",
    timestamp: "2026-08-13T14:15:04Z",
    eventHash:
      "a19382b7c8d9e0f123456789abcdef01",
    previousHash:
      "b72f91a0d81c42e9f7a2b1c8d3e4f56",
    digitalSignature:
      "MEUCIQD83j29f8d7a6c5b4e3d2...",
  },
  {
    id: "evt-44d881",
    actorId: "security.admin",
    action: "UPDATE",
    resourceType: "ACCESS_POLICY",
    resourceId: "policy-0092",
    reason: "Privilege review",
    timestamp: "2026-08-13T14:08:37Z",
    eventHash:
      "b72f91a0d81c42e9f7a2b1c8d3e4f56",
    previousHash:
      "e81a92b73c9d0f123456789abcdef00",
    digitalSignature:
      "MEYCIQDj83j29f8d7a6c5b4e3...",
  },
  {
    id: "evt-2c9811",
    actorId: "jane.doe",
    action: "CREATE",
    resourceType: "DOCUMENT",
    resourceId: "doc-7112",
    reason: "Document uploaded",
    timestamp: "2026-08-13T13:54:22Z",
    eventHash:
      "e81a92b73c9d0f123456789abcdef00",
    previousHash:
      "f19283a7b6c5d4e3f2a1b09876543210",
    digitalSignature:
      "MEQCIFk29d8f7a6b5c4d3e2...",
  },
];

const actionStyles = {
  CREATE: "bg-emerald-400/10 text-emerald-300 border-emerald-400/10",
  UPDATE: "bg-red-400/10 text-red-300 border-red-400/10",
  DELETE: "bg-red-500/15 text-red-400 border-red-500/15",
};

function ActionBadge({ action }) {
  return (
    <span
      className={`inline-flex rounded-md border px-2 py-1 text-[10px] font-semibold tracking-wide ${
        actionStyles[action] || "border-white/10 bg-white/5 text-slate-400"
      }`}
    >
      {action}
    </span>
  );
}

function formatTimestamp(timestamp) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(timestamp));
}

function EventDetailss({ event, onClose }) {
  const [copied, setCopied] = useState(null);

  const copyValue = async (value, field) => {
    await navigator.clipboard.writeText(value);
    setCopied(field);

    setTimeout(() => {
      setCopied(null);
    }, 1500);
  };

   return (
    <div className="space-y-7">

      {/* Header */}

      <section className="flex items-end justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            Audit Trail
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Audit Logs
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Search and investigate recorded audit events.
          </p>

        </div>

        <button className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-slate-400 transition hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-slate-200 md:flex">
          <Download className="h-4 w-4" />
          Export
        </button>

      </section>


      {/* Search / filters */}

      <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">

        <div className="flex flex-col gap-3 lg:flex-row">

          <div className="relative flex-1">

            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actor, resource ID, event ID..."
              className="h-11 w-full rounded-xl border border-white/[0.06] bg-black/20 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-700 transition focus:border-red-500/30 focus:ring-1 focus:ring-red-500/10"
            />

          </div>


          <div className="relative">

            <select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="h-11 min-w-36 appearance-none rounded-xl border border-white/[0.06] bg-black/20 px-4 pr-10 text-xs text-slate-400 outline-none focus:border-red-500/30"
            >
              <option value="ALL">All actions</option>
              <option value="CREATE">Create</option>
              <option value="UPDATE">Update</option>
              <option value="DELETE">Delete</option>
            </select>

            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

          </div>


          <button className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-black/20 px-4 text-xs text-slate-500 transition hover:border-white/[0.1] hover:text-slate-300">
            <SlidersHorizontal className="h-4 w-4" />
            More filters
          </button>

        </div>

      </section>


      {/* Loading */}

      {loading && (

        <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-6 py-16 text-center">

          <div className="mx-auto h-6 w-6 animate-spin rounded-full border-2 border-slate-700 border-t-red-500" />

          <p className="mt-4 text-sm text-slate-500">
            Loading audit events...
          </p>

        </section>

      )}


      {/* Error */}

      {!loading && error && (

        <section className="rounded-2xl border border-red-500/10 bg-red-500/[0.03] px-6 py-10 text-center">

          <p className="text-sm font-medium text-red-400">
            Unable to load audit events
          </p>

          <p className="mt-2 text-xs text-slate-600">
            {error}
          </p>

        </section>

      )}


      {/* Results */}

      {!loading && !error && (

        <section className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">

          <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">

            <div>

              <span className="text-sm font-medium text-slate-300">
                Audit events
              </span>

              <span className="ml-2 text-xs text-slate-600">
                {filteredEvents.length} results
              </span>

            </div>

            <div className="flex items-center gap-2 text-[10px] text-slate-600">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />

              Integrity verified

            </div>

          </div>


          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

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

                  <th className="px-6 py-4 font-medium">
                    Timestamp
                  </th>

                  <th className="px-6 py-4">
                  </th>

                </tr>

              </thead>


              <tbody>

                {filteredEvents.map((event) => (

                  <tr
                    key={event.id}
                    onClick={() => setSelectedEvent(event)}
                    className="cursor-pointer border-b border-white/[0.035] transition hover:bg-red-500/[0.025]"
                  >

                    <td className="px-6 py-4">

                      <span className="text-sm font-medium text-slate-300">
                        {event.actorId}
                      </span>

                    </td>


                    <td className="px-6 py-4">

                      <ActionBadge action={event.action} />

                    </td>


                    <td className="px-6 py-4">

                      <span className="text-xs text-slate-400">
                        {event.resourceType}
                      </span>

                    </td>


                    <td className="px-6 py-4">

                      <span className="font-mono text-xs text-slate-600">
                        {event.resourceId}
                      </span>

                    </td>


                    <td className="px-6 py-4 text-xs text-slate-600">

                      {formatTimestamp(event.timestamp)}

                    </td>


                    <td className="px-6 py-4 text-right">

                      <ChevronRight className="ml-auto h-4 w-4 text-slate-700 transition group-hover:text-red-400" />

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          {/* No results */}

          {filteredEvents.length === 0 && (

            <div className="px-6 py-16 text-center">

              <Search className="mx-auto h-8 w-8 text-slate-700" />

              <p className="mt-3 text-sm text-slate-500">
                No audit events found
              </p>

              <p className="mt-1 text-xs text-slate-700">
                Try adjusting your search or filters.
              </p>

            </div>

          )}

        </section>

      )}


      {/* Details drawer */}

      {selectedEvent && (

        <EventDetails
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />

      )}

    </div>
  );
}

export default function AuditLogs() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [action, setAction] = useState("ALL");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        setError(null);

        const response = await getAuditEvents(0, 20);

        // Spring Page response
        setEvents(response.content || []);
      } catch (err) {
        console.error("Failed to load audit events:", err);

        if (err.message.includes("403")) {
          setError(
            "Access denied. Please log in with an Auditor or Admin account."
          );
        } else if (err.message.includes("401")) {
          setError(
            "Your session has expired. Please log in again."
          );
        } else {
          setError("Unable to load audit events.");
        }
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  const filteredEvents = useMemo(() => {
    const query = search.toLowerCase().trim();

    return events.filter((event) => {
      const matchesSearch =
        !query ||
        event.actorId?.toLowerCase().includes(query) ||
        event.resourceType?.toLowerCase().includes(query) ||
        event.resourceId?.toLowerCase().includes(query) ||
        event.id?.toLowerCase().includes(query);

      const matchesAction =
        action === "ALL" || event.action === action;

      return matchesSearch && matchesAction;
    });
  }, [events, search, action]);

  return (
    <div className="space-y-7">

      {/* Header */}

      <section className="flex items-end justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            Audit Trail
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Audit Logs
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Search and investigate recorded audit events.
          </p>

        </div>

        <button className="hidden items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-2.5 text-xs font-medium text-slate-400 transition hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-slate-200 md:flex">
          <Download className="h-4 w-4" />
          Export
        </button>

      </section>

      {/* Search / filters */}

      <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">

        <div className="flex flex-col gap-3 lg:flex-row">

          <div className="relative flex-1">

            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search actor, resource ID, event ID..."
              className="h-11 w-full rounded-xl border border-white/[0.06] bg-black/20 pl-10 pr-4 text-sm text-slate-200 outline-none placeholder:text-slate-700 transition focus:border-red-500/30 focus:ring-1 focus:ring-red-500/10"
            />

          </div>

          <div className="relative">

            <select
              value={action}
              onChange={(e) => setAction(e.target.value)}
              className="h-11 min-w-36 appearance-none rounded-xl border border-white/[0.06] bg-black/20 px-4 pr-10 text-xs text-slate-400 outline-none focus:border-red-500/30"
            >
              <option value="ALL">All actions</option>
              <option value="CREATE">Create</option>
              <option value="UPDATE">Update</option>
              <option value="DELETE">Delete</option>
            </select>

            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-600" />

          </div>

          <button className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-black/20 px-4 text-xs text-slate-500 transition hover:border-white/[0.1] hover:text-slate-300">
            <SlidersHorizontal className="h-4 w-4" />
            More filters
          </button>

        </div>

      </section>
      
      


      {/* Results */}

      <section className="overflow-hidden rounded-2xl border border-white/[0.06] bg-white/[0.02]">

        <div className="flex items-center justify-between border-b border-white/[0.06] px-6 py-4">

          <div>

            <span className="text-sm font-medium text-slate-300">
              Audit events
            </span>

            <span className="ml-2 text-xs text-slate-600">
              {filteredEvents.length} results
            </span>

          </div>

          <div className="flex items-center gap-2 text-[10px] text-slate-600">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Integrity verified
          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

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

                <th className="px-6 py-4 font-medium">
                  Timestamp
                </th>

                <th className="px-6 py-4">
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredEvents.map((event) => (

                <tr
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className="cursor-pointer border-b border-white/[0.035] transition hover:bg-red-500/[0.025]"
                >

                  <td className="px-6 py-4">

                    <span className="text-sm font-medium text-slate-300">
                      {event.actorId}
                    </span>

                  </td>

                  <td className="px-6 py-4">
                    <ActionBadge action={event.action} />
                  </td>

                  <td className="px-6 py-4">

                    <span className="text-xs text-slate-400">
                      {event.resourceType}
                    </span>

                  </td>

                  <td className="px-6 py-4">

                    <span className="font-mono text-xs text-slate-600">
                      {event.resourceId}
                    </span>

                  </td>

                  <td className="px-6 py-4 text-xs text-slate-600">
                    {formatTimestamp(event.timestamp)}
                  </td>

                  <td className="px-6 py-4 text-right">

                    <ChevronRight className="ml-auto h-4 w-4 text-slate-700 transition group-hover:text-red-400" />

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {filteredEvents.length === 0 && (

          <div className="px-6 py-16 text-center">

            <Search className="mx-auto h-8 w-8 text-slate-700" />

            <p className="mt-3 text-sm text-slate-500">
              No audit events found
            </p>

            <p className="mt-1 text-xs text-slate-700">
              Try adjusting your search or filters.
            </p>

          </div>

        )}

      </section>

      {/* Details drawer */}

      {selectedEvent && (
        <EventDetails
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      )}

    </div>
  );
//   const [events, setEvents] = useState([]);
// const [loading, setLoading] = useState(true);
// const [error, setError] = useState(null);

useEffect(() => {
  async function loadEvents() {
    try {
      setLoading(true);

      const data = await getAuditEvents();

      setEvents(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load audit events.");
    } finally {
      setLoading(false);
    }
  }

  loadEvents();
}, []);
}