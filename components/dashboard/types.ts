// components/dashboard/types.ts

export type Lead = {
  id: string;
  name: string;           // flat
  phoneNumber: string;    // flat
  emailId?: string | null;
  requirement: string;
  pinCode: string;
  city: string;
  state: string;
  recharge?: any | null;
  raw: any | null
};

/* ─── config placeholders — fill with your real values ─── */
export const UNLOCK_AMOUNT = 249;
export const UPI_ID = "metacalc@upi";            // TODO: your UPI id
export const WHATSAPP_NUMBER = "919999999999";   // TODO: country code + number, no "+"