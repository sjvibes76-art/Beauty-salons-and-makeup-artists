import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBookingTotals,
  validateEmail,
  validateUSPhone,
  validateUSZip,
  resolveGiftCardAmount,
  computeQuizRecommendation,
  generateAvailabilitySlots,
} from './salonLogic';

test('calculateBookingTotals sums USD prices and formats duration', () => {
  const summary = calculateBookingTotals([
    { id: 'cut', name: "Women's Haircut", priceUsd: 75, durationMins: 60 },
    { id: 'gel', name: 'Gel Manicure', priceUsd: 45, durationMins: 45 },
  ]);
  assert.equal(summary.totalPriceUsd, 120);
  assert.equal(summary.totalDurationMins, 105);
  assert.equal(summary.formattedDuration, '1 hr 45 min');
  assert.equal(summary.serviceCount, 2);
});

test('validateEmail and validateUSPhone validate US contact inputs accurately', () => {
  assert.equal(validateEmail('client@example.com'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateUSPhone('(512) 555-0199'), true);
  assert.equal(validateUSPhone('15125550199'), true);
  assert.equal(validateUSPhone('555-123'), false);
  assert.equal(validateUSZip('78704'), true);
  assert.equal(validateUSZip('78704-1234'), true);
  assert.equal(validateUSZip('7870'), false);
});

test('resolveGiftCardAmount handles presets and custom boundaries', () => {
  assert.deepEqual(resolveGiftCardAmount(100, ''), { valid: true, amount: 100 });
  assert.equal(resolveGiftCardAmount('custom', '15').valid, false);
  assert.equal(resolveGiftCardAmount('custom', '250').amount, 250);
});

test('computeQuizRecommendation selects the dominant style category', () => {
  const result = computeQuizRecommendation({
    q1: 'bridal-soft-glam',
    q2: 'bridal-soft-glam',
    q3: 'glass-skin-ritual',
  });
  assert.equal(result, 'bridal-soft-glam');
});

test('generateAvailabilitySlots returns deterministic slots with available options', () => {
  const slots = generateAvailabilitySlots('2026-12-22', 'first-available');
  assert.equal(slots.length, 9);
  assert.equal(slots.some((s) => s.available), true);
});
