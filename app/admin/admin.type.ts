export type Assignment = {
  id: string;
  userId: string;
  user?: { id: string; userName?: string | null } | null;
  status?: string;            // 🔑 ye add karo (DealStatus)
  addressId: string | null;
  useraddress?: AddressOption | null;
  note: string | null;
  isVerified: boolean;
  isPaid: boolean;
  paidAt: string | null;
  recharge?: any;
};

export type LeadLog = {
  id: string;
  requirement: string;
  status: string;
  city: string;
  state: string;
  pinCode: string;
  createdAt: string;
  lead: LeadRow;
  assignments: Assignment[];   // 🔑 ye line honi chahiye
};

export type AddressOption = {
  id: string;
  address?: string | null;
  pinCode: string;
  city: string;
  state?: string | null;
};
export type LeadRow = {
  id: string;
  name: string;
  phoneNumber: string;
  emailId?: string | null;
  rating?: number | null;
  createdAt: string;

};
export type UserOption = {
  id: string;
  userName?: string;
  phoneNumber?: string;
  city?: string;
  state?: string;
  pinCode?: string;
};