import { Lead } from "@/components/dashboard/types";

export function toRow(l: any): Lead & { emailId?: string; raw?: any } {
  const log = l?.leadlogs?.[0];
  return {
    id: l.id,
    name: l.name,
    phoneNumber: l.phoneNumber,
    emailId: l.emailId,
    requirement: log?.requirement ?? "—",
    pincode: log?.pinCode ?? "—",
    city: log?.city ?? "—",
    state: log?.state ?? "—",
    raw: l,
  };
}
