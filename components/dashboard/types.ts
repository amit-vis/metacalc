// components/dashboard/types.ts

export type Lead = {
  id: string;
  name: string;
  phoneNumber: string;
  requirement: string;
  pincode: string;
  city: string;
  state: string;
};

/* ─── config placeholders — fill with your real values ─── */
export const UNLOCK_AMOUNT = 249;
export const UPI_ID = "metacalc@upi";            // TODO: your UPI id
export const WHATSAPP_NUMBER = "919999999999";   // TODO: country code + number, no "+"