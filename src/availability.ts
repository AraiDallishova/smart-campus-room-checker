export type Booking = { start: number; end: number };

export type Verdict =
  | { kind: 'available' }
  | { kind: 'unavailable'; reason: string };

export type EvaluationResult = { verdict: Verdict; errors: string[] };

export const toMinutes = (raw: string): number | null => {
  const s = raw.trim();
  if (s === '') return null;
  if (/^\d+$/.test(s)) {
    const n = Number(s);
    return Number.isInteger(n) ? n : null;
  }
  const m = /^(\d{1,2}):([0-5]\d)$/.exec(s);
  if (!m) return null;
  return Number(m[1]) * 60 + Number(m[2]);
};

export const toHHMM = (mins: number): string => {
  const h = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

export const evaluateAvailability = (
  startRaw: string,
  endRaw: string,
  blocked: boolean,
  now: number,
  bookings: Booking[]
): EvaluationResult => {
  const errors: string[] = [];
  const start = toMinutes(startRaw);
  const end = toMinutes(endRaw);

  if (start === null) errors.push('Enter a start time as HH:MM or minutes after midnight (e.g. 10:00 or 600).');
  if (end === null) errors.push('Enter an end time as HH:MM or minutes after midnight (e.g. 11:00 or 660).');
  if (start !== null && end !== null) {
    if (start < 0 || start > 1440 || end < 0 || end > 1440) {
      errors.push('Times must be between 0 and 1440 (minutes after midnight).');
    }
    if (start >= end) {
      errors.push('Start time must be strictly before the end time.');
    }
    if (start <= now) {
      errors.push(`Start time must be strictly after the current time (${toHHMM(now)}).`);
    }
    if (end - start > 120) {
      errors.push(`Duration must not exceed 120 minutes. You requested ${end - start} minutes. Exactly 120 minutes is allowed.`);
    }
  }

  if (errors.length > 0) {
    return { errors, verdict: { kind: 'unavailable', reason: errors.join(' ') } };
  }

  if (blocked) {
    return { errors, verdict: { kind: 'unavailable', reason: 'Room 305 is currently blocked and cannot be booked.' } };
  }

  const s = start as number;
  const e = end as number;
  for (const b of bookings) {
    const overlaps = s < b.end && b.start < e;
    if (overlaps) {
      return {
        errors,
        verdict: {
          kind: 'unavailable',
          reason: `Overlaps with an existing booking (${toHHMM(b.start)}–${toHHMM(b.end)}). Touching endpoints are allowed.`,
        },
      };
    }
  }

  return { errors, verdict: { kind: 'available' } };
};
