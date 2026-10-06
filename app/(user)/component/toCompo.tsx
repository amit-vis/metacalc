import { Lead } from "@/components/dashboard/types";

export function toRow(l: any): Lead & { emailId?: string; raw?: any } {
  const log = l?.leadlogs?.[0];
  return {
    id: l.id,
    name: l?.lead?.name,
    phoneNumber: l.lead.phoneNumber,
    emailId: l.lead.emailId,
    requirement: log?.requirement ?? "—",
    pinCode: log?.pinCode ?? "—",
    city: log?.city ?? "—",
    state: log?.state ?? "—",
    raw: l,
    recharge: l?.recharge ?? null,
  };
}
