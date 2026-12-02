import { describe, it, expect } from 'vitest';
import { evaluateAvailability, type Booking } from './availability';
import { EXISTING_BOOKINGS as BOOKINGS, NOW, ROOM_NAME } from './campusConfig';
const clone = (b: Booking[]): Booking[] => b.map((x) => ({ ...x }));

describe('evaluateAvailability', () => {
  it('rejects start >= end', () => {
    const r = evaluateAvailability('720', '660', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/strictly before/i);

    const r2 = evaluateAvailability('720', '720', false, NOW, BOOKINGS);
    expect(r2.verdict.kind).toBe('unavailable');
  });

  it('rejects requests in the past (start <= now)', () => {
    const r = evaluateAvailability('540', '570', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/strictly after/i);
  });

  it('rejects duration over 120 minutes but allows exactly 120', () => {
    const over = evaluateAvailability('700', '821', false, NOW, BOOKINGS);
    expect(over.verdict.kind).toBe('unavailable');
    expect(over.verdict.kind === 'unavailable' && over.verdict.reason).toMatch(/120/i);

    const exact = evaluateAvailability('700', '820', false, NOW, BOOKINGS);
    expect(exact.verdict.kind).toBe('available');
  });

  it('rejects a blocked room for every valid request', () => {
    const r = evaluateAvailability('700', '720', true, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/blocked/i);
  });

  it('rejects overlapping bookings', () => {
    const r = evaluateAvailability('630', '690', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/overlap/i);
  });

  it('allows bookings that only touch at endpoints', () => {
    const left = evaluateAvailability('580', '600', false, NOW, BOOKINGS);
    expect(left.verdict.kind).toBe('available');

    const right = evaluateAvailability('660', '720', false, NOW, BOOKINGS);
    expect(right.verdict.kind).toBe('available');
  });

  it('does not modify the bookings array', () => {
    const snapshot = clone(BOOKINGS);
    evaluateAvailability('630', '690', false, NOW, BOOKINGS);
    evaluateAvailability('660', '720', false, NOW, BOOKINGS);
    evaluateAvailability('700', '820', true, NOW, BOOKINGS);
    expect(BOOKINGS).toEqual(snapshot);
    expect(BOOKINGS).toBe(BOOKINGS);
  });

  it('AC1: rejects a request whose start is in the past', () => {
    const r = evaluateAvailability('530', '560', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/strictly after/i);
  });

  it('AC1: rejects a reversed interval (end before start)', () => {
    const r = evaluateAvailability('720', '600', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/strictly before/i);
  });

  it('AC2: rejects a 121-minute duration', () => {
    const r = evaluateAvailability('600', '721', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/120/);
  });

  it('blocked-room rejection message contains the room name from campusConfig', () => {
    const r = evaluateAvailability('700', '720', true, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toContain(ROOM_NAME);
  });

  it('AC3: rejects a blocked room even for a slot that would otherwise be free', () => {
    const r = evaluateAvailability('700', '720', true, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/blocked/i);
  });

  it('AC4: rejects a request that starts inside an existing booking', () => {
    const r = evaluateAvailability('610', '650', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/overlap/i);
  });

  it('AC4: rejects a request that ends inside an existing booking', () => {
    const r = evaluateAvailability('590', '610', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/overlap/i);
  });

  it('AC4: rejects a request that fully contains an existing booking', () => {
    const r = evaluateAvailability('590', '670', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('unavailable');
    expect(r.verdict.kind === 'unavailable' && r.verdict.reason).toMatch(/overlap/i);
  });

  it('AC4: allows a slot that ends exactly where a booking starts', () => {
    const r = evaluateAvailability('550', '600', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('available');
  });

  it('AC5: leaves the fixture unchanged after an allowed request', () => {
    const snapshot = clone(BOOKINGS);
    const r = evaluateAvailability('660', '720', false, NOW, BOOKINGS);
    expect(r.verdict.kind).toBe('available');
    expect(BOOKINGS).toEqual(snapshot);
  });
});
