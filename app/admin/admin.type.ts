export type LeadLog = {
  id: string;
  userId: string | null;
  isVerified: boolean;
  note: string | null;
  requirement: string;
  status: string;
  city: string;
  state: string;
  pinCode: string;
  createdAt: string;
  recharge?: any;
  user?: { id: string; userName?: string } | null;
   addressId?: string | null;                 // NEW
  useraddress?: AddressOption | null; 
  leadRow: LeadRow;
  lead: any | null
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