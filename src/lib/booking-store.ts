export interface BookingRecord {
  refCode: string;
  treatmentSlug: string;
  treatmentTitleEn: string;
  treatmentTitleAr: string;
  teeth: number[];
  date: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  email?: string;
  notes?: string;
  status: "confirmed" | "pending" | "completed";
  createdAt: string;
}

const STORAGE_KEY = "dentivilla_bookings_v1";

export const DEMO_BOOKING: BookingRecord = {
  refCode: "DV-202601",
  treatmentSlug: "consultation",
  treatmentTitleEn: "Comprehensive Consultation",
  treatmentTitleAr: "الكشف الشامل وخطة العلاج",
  teeth: [11, 21],
  date: "2026-12-24",
  timeSlot: "5:00 PM",
  fullName: "Demo Patient",
  phone: "01132081093",
  email: "patient@example.com",
  notes: "Smile design inquiry & check-up",
  status: "confirmed",
  createdAt: "2026-12-20T14:00:00Z",
};

export function normalizePhone(value: string): string {
  return value.replace(/\D/g, "");
}

export function getStoredBookings(): BookingRecord[] {
  if (typeof window === "undefined") return [DEMO_BOOKING];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [DEMO_BOOKING];
    const parsed = JSON.parse(raw) as BookingRecord[];
    const hasDemo = parsed.some((b) => b.refCode === DEMO_BOOKING.refCode);
    return hasDemo ? parsed : [DEMO_BOOKING, ...parsed];
  } catch {
    return [DEMO_BOOKING];
  }
}

export function saveBooking(record: BookingRecord): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getStoredBookings().filter((b) => b.refCode !== record.refCode);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
  } catch {
    // ignore storage errors
  }
}

export function findBooking(refCode: string, phone: string): BookingRecord | null {
  const cleanRef = refCode.trim().toUpperCase();
  const cleanPhone = normalizePhone(phone);
  if (!cleanRef || !cleanPhone) return null;
  const match = getStoredBookings().find(
    (b) => b.refCode.toUpperCase() === cleanRef && normalizePhone(b.phone).endsWith(cleanPhone.slice(-10))
  );
  return match || null;
}

export function generateRefCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "DV-";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}
