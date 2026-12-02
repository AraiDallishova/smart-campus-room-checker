import { useMemo, useState } from 'react';
import {
  DoorOpen,
  Clock,
  CalendarClock,
  CheckCircle2,
  XCircle,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import {
  evaluateAvailability,
  toMinutes,
  toHHMM,
  type Verdict,
} from './availability';
import { EXISTING_BOOKINGS, NOW, ROOM_NAME } from './campusConfig';

export default function App() {
  const [startRaw, setStartRaw] = useState('10:30');
  const [endRaw, setEndRaw] = useState('11:30');
  const [blocked, setBlocked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { verdict, errors } = useMemo(
    () => evaluateAvailability(startRaw, endRaw, blocked, NOW, EXISTING_BOOKINGS),
    [startRaw, endRaw, blocked]
  );

  const showResult = submitted;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-5 py-6 sm:py-8">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shadow-sm">
              <DoorOpen size={22} />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">Smart Campus Room Availability</h1>
              <p className="text-sm text-slate-500">Check whether a room is free — no booking is created.</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-5 py-6 sm:py-10 space-y-6">
        {/* Room card */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-xl bg-slate-900 text-white flex items-center justify-center text-lg font-semibold">
                305
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">Room</p>
                <p className="text-lg font-semibold">{ROOM_NAME} — Lecture Hall</p>
                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                  <Clock size={14} /> Current time: {toHHMM(NOW)}
                </p>
              </div>
            </div>
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-200 rounded-xl px-3.5 py-2.5">
              <input
                type="checkbox"
                checked={blocked}
                onChange={(e) => setBlocked(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-rose-600 focus:ring-rose-500"
              />
              <span className="text-sm font-medium flex items-center gap-1.5">
                <ShieldAlert size={15} className="text-rose-500" /> Simulate blocked room
              </span>
            </label>
          </div>
        </section>

        {/* Form */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4">
            Check availability
          </h2>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TimeField
                label="Start time"
                hint="HH:MM or minutes after midnight"
                value={startRaw}
                onChange={setStartRaw}
                example="10:30"
              />
              <TimeField
                label="End time"
                hint="HH:MM or minutes after midnight"
                value={endRaw}
                onChange={setEndRaw}
                example="11:30"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-sky-600 hover:bg-sky-700 active:bg-sky-800 text-white font-medium rounded-xl px-5 py-2.5 transition-colors shadow-sm"
              >
                Check availability <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setStartRaw('10:30');
                  setEndRaw('11:30');
                  setBlocked(false);
                  setSubmitted(false);
                }}
                className="text-sm text-slate-500 hover:text-slate-700 font-medium px-2 py-2"
              >
                Reset
              </button>
            </div>
          </form>

          {/* Result */}
          {showResult && verdict && (
            <ResultPanel verdict={verdict} startRaw={startRaw} endRaw={endRaw} />
          )}
        </section>

        {/* Existing bookings */}
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-4 flex items-center gap-2">
            <CalendarClock size={15} /> Existing bookings today
          </h2>
          <ul className="divide-y divide-slate-100">
            {EXISTING_BOOKINGS.map((b, i) => (
              <li key={i} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  <span className="font-medium text-slate-800">{toHHMM(b.start)} – {toHHMM(b.end)}</span>
                </div>
                <span className="text-sm text-slate-500">{b.end - b.start} min</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-400 mt-3">
            This list is read-only. Checking availability never changes these bookings.
          </p>
        </section>

        <footer className="text-center text-xs text-slate-400 pt-2 pb-4">
          Prototype with fictional data · No login, backend, or bookings are created
        </footer>
      </main>
    </div>
  );
}

function TimeField({
  label,
  hint,
  value,
  onChange,
  example,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
  example: string;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700 mb-1.5">{label}</span>
      <input
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={example}
        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
      />
      <span className="block text-xs text-slate-400 mt-1">{hint}</span>
    </label>
  );
}

function ResultPanel({
  verdict,
  startRaw,
  endRaw,
}: {
  verdict: Verdict;
  startRaw: string;
  endRaw: string;
}) {
  const start = toMinutes(startRaw);
  const end = toMinutes(endRaw);
  const duration = start !== null && end !== null ? end - start : null;

  if (verdict.kind === 'available') {
    return (
      <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5 animate-[fadeIn_0.2s_ease-out]">
        <div className="flex items-start gap-3">
          <CheckCircle2 size={22} className="text-emerald-600 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold text-emerald-800">Available</p>
            <p className="text-sm text-emerald-800 mt-0.5">
              Room 305 is free for your requested time
              {start !== null && end !== null ? ` (${toHHMM(start)}–${toHHMM(end)}` : ''}
              {duration !== null ? `, ${duration} min)` : ''}. Endpoint-touching bookings are allowed.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 sm:p-5 animate-[fadeIn_0.2s_ease-out]">
      <div className="flex items-start gap-3">
        <XCircle size={22} className="text-rose-600 mt-0.5 shrink-0" />
        <div>
          <p className="font-semibold text-rose-800">Unavailable</p>
          <p className="text-sm text-rose-800 mt-0.5">{verdict.reason}</p>
        </div>
      </div>
    </div>
  );
}
