// components/dashboard/types.ts

export type Lead = {
  id: string;             // assignment id (recharge/status isi pe bhejna)
  name: string;
  phoneNumber: string;
  emailId?: string | null;
  requirement: string;
  pinCode: string;
  city: string;
  state: string;
  status?: string;        // deal status (LeadLog se)
  note?: string | null;   // assignment note
  isPaid: boolean;        // 🔑 masking isi pe
  recharge?: any | null;  // payment record (pill + FAILED highlight ke liye)
  raw: any | null;
};

/* ─── config — apni real values daal ─── */
export const UNLOCK_AMOUNT = 249;
export const UPI_ID = "917580946569@waicici";            // TODO
export const WHATSAPP_NUMBER = "9174128063";   // TODO (country code + number, no "+")