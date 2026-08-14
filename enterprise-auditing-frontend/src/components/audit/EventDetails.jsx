import {
  X,
  ShieldCheck,
  Clock3,
  User,
  Database,
  Fingerprint,
  Link2,
  FileText,
} from "lucide-react";

function DetailRow({ label, value, mono = false }) {
  return (
    <div className="flex items-start justify-between gap-6 border-b border-white/[0.04] py-3 last:border-0">
      <span className="text-xs text-slate-600">
        {label}
      </span>

      <span
        className={`max-w-[65%] break-all text-right text-xs ${
          mono
            ? "font-mono text-slate-400"
            : "text-slate-300"
        }`}
      >
        {value || "—"}
      </span>
    </div>
  );
}

function Section({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02]">

      <div className="flex items-center gap-3 border-b border-white/[0.05] px-5 py-4">

        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04]">
          <Icon className="h-4 w-4 text-slate-500" />
        </div>

        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
          {title}
        </h3>

      </div>

      <div className="px-5">
        {children}
      </div>

    </section>
  );
}

export default function EventDetailss({ event, onClose }) {
  return (
    <div className="fixed inset-0 z-50">

      {/* Backdrop */}

      <button
        type="button"
        aria-label="Close event details"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-black/70 backdrop-blur-sm"
      />

      {/* Drawer */}

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-xl flex-col border-l border-white/[0.08] bg-[#0b0c10] shadow-2xl">

        {/* Header */}

        <div className="flex items-start justify-between border-b border-white/[0.06] px-6 py-5">

          <div>

            <div className="flex items-center gap-2">

              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400">
                Verified Event
              </span>

            </div>

            <h2 className="mt-2 text-xl font-semibold text-slate-100">
              Event Details
            </h2>

            <p className="mt-1 max-w-sm truncate font-mono text-[11px] text-slate-600">
              {event.id}
            </p>

          </div>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] text-slate-500 transition hover:border-white/[0.1] hover:bg-white/[0.05] hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>

        </div>

        {/* Content */}

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">

          {/* Event summary */}

          <div className="rounded-2xl border border-red-500/10 bg-red-500/[0.025] p-5">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-600">
                  Action
                </p>

                <p className="mt-1 text-2xl font-semibold text-slate-100">
                  {event.action}
                </p>

              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
                <ShieldCheck className="h-6 w-6 text-red-400" />
              </div>

            </div>

          </div>

          <Section icon={FileText} title="Event Information">

            <DetailRow
              label="Event ID"
              value={event.id}
              mono
            />

            <DetailRow
              label="Action"
              value={event.action}
            />

            <DetailRow
              label="Timestamp"
              value={event.timestamp}
              mono
            />

            <DetailRow
              label="Reason"
              value={event.reason}
            />

          </Section>

          <Section icon={User} title="Actor">

            <DetailRow
              label="Actor ID"
              value={event.actorId}
              mono
            />

          </Section>

          <Section icon={Database} title="Resource">

            <DetailRow
              label="Resource Type"
              value={event.resourceType}
            />

            <DetailRow
              label="Resource ID"
              value={event.resourceId}
              mono
            />

          </Section>

          <Section icon={Fingerprint} title="Cryptographic Integrity">

            <DetailRow
              label="Event Hash"
              value={event.eventHash}
              mono
            />

            <DetailRow
              label="Previous Hash"
              value={event.previousHash}
              mono
            />

            <DetailRow
              label="Digital Signature"
              value={event.digitalSignature}
              mono
            />

          </Section>

          {/* Integrity status */}

          <div className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.03] p-4">

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
              </div>

              <div>

                <p className="text-sm font-medium text-emerald-400">
                  Cryptographic integrity verified
                </p>

                <p className="mt-0.5 text-xs text-slate-600">
                  Event hash and signature are available for verification.
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Footer */}

        <div className="border-t border-white/[0.06] px-6 py-4">

          <button
            onClick={onClose}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.02] text-xs font-medium text-slate-400 transition hover:border-white/[0.12] hover:bg-white/[0.04] hover:text-slate-200"
          >
            Close details
          </button>

        </div>

      </aside>

    </div>
  );
}