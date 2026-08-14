import {
  ShieldCheck,
  ShieldAlert,
  RefreshCw,
  Clock3,
  Link2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { verifyAuditChain } from "../api/auditApi";
export default function Integrity() {

    console.log("INTEGRITY PAGE RENDERED");
  const [verifying, setVerifying] = useState(false);
  const [verification, setVerification] = useState(null);
  const [error, setError] = useState("");

  const handleVerify = async () => {
    console.log("Starting integrity verification...");

    try {
      setVerifying(true);
      setError("");

      const response = await verifyAuditChain();

      console.log("Integrity verification response:", response);

      setVerification(response);
    } catch (err) {
      console.error("Integrity verification failed:", err);
      setError(err.message || "Unable to verify audit chain.");
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    handleVerify();
  }, []);


  return (
    <div className="space-y-7">
        {error && (
  <div className="rounded-2xl border border-red-500/20 bg-red-500/[0.04] p-5">
    <div className="flex items-center gap-3">
      <ShieldAlert className="h-5 w-5 text-red-400" />

      <div>
        <p className="text-sm font-semibold text-red-400">
          Integrity verification failed
        </p>

        <p className="mt-1 text-xs text-slate-500">
          {error}
        </p>
      </div>
    </div>
  </div>
)}

      {/* Header */}

      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-end">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-red-500">
            Security
          </p>

          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-100">
            Integrity Monitoring
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Verify the cryptographic integrity of the audit chain.
          </p>

        </div>

        <button
          onClick={handleVerify}
          disabled={verifying}
          className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-red-900/20 transition hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-60"
        >

          <RefreshCw
            className={`h-4 w-4 ${
              verifying ? "animate-spin" : ""
            }`}
          />

          {verifying ? "Verifying..." : "Verify Chain"}

        </button>

      </section>


      {/* Main status */}

      <section className="relative overflow-hidden rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.025] p-7">

        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-emerald-500/[0.03] blur-3xl" />

        <div className="relative flex flex-col gap-6 md:flex-row md:items-center">

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.07]">

            <ShieldCheck className="h-8 w-8 text-emerald-400" />

          </div>

          <div>

            <div className="flex items-center gap-3">

<h3 className="text-xl font-semibold text-slate-100">
  {verification
    ? verification.valid
      ? "Audit chain verified"
      : "Integrity failure detected"
    : "Verifying audit chain..."}
</h3>

<span
  className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide ${
    verification?.valid
      ? "border-emerald-500/10 bg-emerald-500/10 text-emerald-400"
      : "border-red-500/10 bg-red-500/10 text-red-400"
  }`}
>
  {verification
    ? verification.valid
      ? "HEALTHY"
      : "CRITICAL"
    : "VERIFYING"}
</span>

            </div>

<p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
  {verification
    ? verification.valid
      ? "All recorded events passed hash-chain and digital signature verification."
      : verification.message
    : "Checking hash-chain integrity and digital signatures..."}
</p>

          </div>

        </div>

      </section>


      {/* Metrics */}

      <section className="grid gap-4 sm:grid-cols-3">

        <MetricCard
        label="Total events"
        value={verification?.totalEvents ?? "—"}
        icon={Link2}
        />

        <MetricCard
        label="Verified events"
        value={verification?.verifiedEvents ?? "—"}
        icon={CheckCircle2}
        positive={verification?.valid}
        />

        <MetricCard
        label="Integrity failures"
        value={
            verification
            ? verification.valid
                ? 0
                : 1
            : "—"
        }
        icon={verification?.valid ? ShieldCheck : ShieldAlert}
        positive={verification?.valid}
        />

      </section>

      {verification && !verification.valid && (
  <section className="rounded-2xl border border-red-500/15 bg-red-500/[0.025] p-6">

    <div className="flex items-start gap-4">

      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
        <ShieldAlert className="h-4 w-4 text-red-400" />
      </div>

      <div className="min-w-0 flex-1">

        <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">

          <div>
            <p className="text-sm font-semibold text-red-300">
              Chain integrity violation
            </p>

            <p className="mt-1 text-xs text-slate-600">
              The audit chain failed verification at event position{" "}
              {verification.brokenAtPosition}.
            </p>
          </div>

          <span className="font-mono text-[10px] font-semibold text-red-400">
            {verification.failureType}
          </span>

        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">

          <InfoItem
            label="Broken event"
            value={verification.brokenAtEventId}
          />

          <InfoItem
            label="Timestamp"
            value={verification.brokenAtTimestamp}
          />

          <InfoItem
            label="Actor"
            value={verification.actorId}
          />

          <InfoItem
            label="Action"
            value={verification.action}
          />

          <InfoItem
            label="Resource type"
            value={verification.resourceType}
          />

          <InfoItem
            label="Resource ID"
            value={verification.resourceId}
          />

        </div>

        <div className="mt-5 rounded-xl border border-red-500/10 bg-black/20 p-4">

          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-700">
            Expected hash
          </p>

          <p className="mt-2 break-all font-mono text-[11px] text-slate-500">
            {verification.expectedHash || "—"}
          </p>

        </div>

      </div>

    </div>

  </section>
)}


      {/* Chain visualization */}

      <section className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-600">
              Cryptographic chain
            </p>

            <h3 className="mt-1 text-sm font-medium text-slate-300">
              Recent verified links
            </h3>

          </div>

          <span className="flex items-center gap-2 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Chain intact
          </span>

        </div>


        <div className="mt-7 overflow-x-auto pb-2">

          <div className="flex min-w-[700px] items-center justify-center gap-0">

            <ChainNode
              event="evt-44d881"
              hash="b72f91..."
            />

            <ChainLink />

            <ChainNode
              event="evt-5512aa"
              hash="a19382..."
            />

            <ChainLink />

            <ChainNode
              event="evt-192a83"
              hash="c82d7f..."
            />

            <ChainLink />

            <ChainNode
              event="evt-73b921"
              hash="72bc91..."
            />

          </div>

        </div>

      </section>


      {/* Last verification */}

      <section className="grid gap-4 lg:grid-cols-2">

        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04]">
              <Clock3 className="h-4 w-4 text-slate-500" />
            </div>

            <div>

              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-600">
                Last verification
              </p>

              <p className="mt-1 text-sm font-medium text-slate-300">
                Today at 14:32:08
              </p>

            </div>

          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">

            <InfoItem
              label="Events verified"
              value="12,482"
            />

            <InfoItem
              label="Verification time"
              value="1.84s"
            />

          </div>

        </div>


        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04]">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
            </div>

            <div>

              <p className="text-[10px] uppercase tracking-[0.16em] text-slate-600">
                Verification checks
              </p>

              <p className="mt-1 text-sm font-medium text-slate-300">
                All systems passed
              </p>

            </div>

          </div>

          <div className="mt-5 space-y-3">

            <CheckRow text="Previous hash links" />

            <CheckRow text="Event hashes" />

            <CheckRow text="Digital signatures" />

          </div>

        </div>

      </section>


      {/* Explanation */}

      <section className="rounded-2xl border border-red-500/10 bg-red-500/[0.025] p-6">

        <div className="flex gap-4">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">

            <AlertTriangle className="h-4 w-4 text-red-400" />

          </div>

          <div>

            <h3 className="text-sm font-semibold text-slate-200">
              How integrity verification works
            </h3>

            <p className="mt-2 max-w-3xl text-xs leading-6 text-slate-600">

              Each audit event contains a SHA-256 hash and a reference
              to the previous event's hash. During verification, the
              system recalculates each event hash, validates the chain
              links and verifies the digital signature.

            </p>

          </div>

        </div>

      </section>

    </div>
  );
}


function MetricCard({
  label,
  value,
  icon: Icon,
  positive = false,
}) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5">

      <div className="flex items-center justify-between">

        <span className="text-xs text-slate-600">
          {label}
        </span>

        <Icon
          className={`h-4 w-4 ${
            positive
              ? "text-emerald-400"
              : "text-slate-600"
          }`}
        />

      </div>

      <p className="mt-4 text-2xl font-semibold tracking-tight text-slate-200">
        {value}
      </p>

    </div>
  );
}


function ChainNode({ event, hash }) {
  return (
    <div className="w-40 rounded-xl border border-emerald-500/10 bg-emerald-500/[0.025] p-4">

      <div className="flex items-center justify-between">

        <span className="text-[9px] uppercase tracking-wider text-slate-600">
          Event
        </span>

        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />

      </div>

      <p className="mt-3 font-mono text-xs text-slate-400">
        {event}
      </p>

      <p className="mt-2 font-mono text-[10px] text-slate-700">
        {hash}
      </p>

    </div>
  );
}


function ChainLink() {
  return (
    <div className="relative flex w-16 items-center justify-center">

      <div className="h-px w-full bg-emerald-500/20" />

      <div className="absolute h-1.5 w-1.5 rounded-full bg-emerald-400" />

    </div>
  );
}


function InfoItem({ label, value }) {
  return (
    <div>

      <p className="text-[10px] uppercase tracking-wider text-slate-700">
        {label}
      </p>

      <p className="mt-1.5 text-sm font-medium text-slate-400">
        {value}
      </p>

    </div>
  );
}


function CheckRow({ text }) {
  return (
    <div className="flex items-center gap-3">

      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />

      <span className="text-xs text-slate-500">
        {text}
      </span>

    </div>
  );
}

