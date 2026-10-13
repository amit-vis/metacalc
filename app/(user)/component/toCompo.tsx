import { Lead } from "@/components/dashboard/types";

// Seller ko API se LeadAssignment row milti hai:
//   a = { id, note, isVerified, isPaid, recharge, useraddress,
//         leadLog: { requirement, city, state, pinCode, status, lead:{name,phone,email} } }
export function toRow(a: any): Lead {
  const ll = a?.leadLog;   // LeadLogs (requirement)
  const lead = ll?.lead; 
  console.log("here is lead", lead, ll)  // actual lead (name/phone/email)
  return {
    id: a.id,              // 🔑 assignment id
    name: lead?.name ?? "—",
    phoneNumber: lead?.phoneNumber ?? "—",
    emailId: lead?.emailId ?? null,
    requirement: ll?.requirement ?? "—",
    pinCode: ll?.pinCode ?? "—",
    city: ll?.city ?? "—",
    state: ll?.state ?? "—",
    status: ll?.status,
    note: ll?.note ?? null,
    isPaid: a?.isPaid ?? false,
    recharge: a?.recharge ?? null,
    raw: a,
  };
}