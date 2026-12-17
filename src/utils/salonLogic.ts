export interface ServicePriceItem {
  id: string;
  name: string;
  priceUsd: number;
  durationMins: number;
}

export interface BookingSummary {
  totalPriceUsd: number;
  totalDurationMins: number;
  formattedDuration: string;
  serviceCount: number;
}

export function calculateBookingTotals(selectedServices: ServicePriceItem[]): BookingSummary {
  const totalPriceUsd = selectedServices.reduce((sum, item) => sum + item.priceUsd, 0);
  const totalDurationMins = selectedServices.reduce((sum, item) => sum + item.durationMins, 0);

  const hours = Math.floor(totalDurationMins / 60);
  const mins = totalDurationMins % 60;
  let formattedDuration = '0 min';

  if (hours > 0 && mins > 0) {
    formattedDuration = `${hours} hr ${mins} min`;
  } else if (hours > 0) {
    formattedDuration = `${hours} hr`;
  } else if (mins > 0) {
    formattedDuration = `${mins} min`;
  }

  return {
    totalPriceUsd,
    totalDurationMins,
    formattedDuration,
    serviceCount: selectedServices.length,
  };
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateUSPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export function validateUSZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip.trim());
}

export function formatDuration(mins: number): string {
  const hours = Math.floor(mins / 60);
  const remainder = mins % 60;
  if (hours > 0 && remainder > 0) return `${hours}h ${remainder}m`;
  if (hours > 0) return `${hours}h`;
  return `${remainder}m`;
}

export function resolveGiftCardAmount(presetAmount: number | 'custom', customInput: string): {
  valid: boolean;
  amount: number;
  error?: string;
} {
  if (presetAmount !== 'custom') {
    return { valid: true, amount: presetAmount };
  }
  const parsed = Number(customInput);
  if (!Number.isFinite(parsed) || parsed < 25 || parsed > 1000) {
    return {
      valid: false,
      amount: 0,
      error: 'Enter a custom amount between $25 and $1,000.',
    };
  }
  return { valid: true, amount: Math.round(parsed) };
}

export type QuizCategoryKey = 'balayage-glow' | 'bridal-soft-glam' | 'glass-skin-ritual' | 'editorial-precision';

export function computeQuizRecommendation(answers: Record<string, QuizCategoryKey>): QuizCategoryKey {
  const counts: Record<QuizCategoryKey, number> = {
    'balayage-glow': 0,
    'bridal-soft-glam': 0,
    'glass-skin-ritual': 0,
    'editorial-precision': 0,
  };

  Object.values(answers).forEach((key) => {
    if (key in counts) {
      counts[key] += 1;
    }
  });

  let winner: QuizCategoryKey = 'balayage-glow';
  let maxVotes = -1;
  (Object.keys(counts) as QuizCategoryKey[]).forEach((key) => {
    if (counts[key] > maxVotes) {
      maxVotes = counts[key];
      winner = key;
    }
  });

  return winner;
}

export interface TimeSlotOption {
  time: string;
  available: boolean;
}

export function generateAvailabilitySlots(dateIso: string, stylistId: string): TimeSlotOption[] {
  const baseTimes = [
    '9:00 AM',
    '9:45 AM',
    '10:30 AM',
    '11:30 AM',
    '1:00 PM',
    '2:15 PM',
    '3:30 PM',
    '4:45 PM',
    '5:30 PM',
  ];

  // Deterministic pseudo-availability based on date string & stylist
  const seed = (dateIso + stylistId).split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

  return baseTimes.map((time, idx) => ({
    time,
    available: (seed + idx * 3) % 5 !== 0,
  }));
}
