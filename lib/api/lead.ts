import { getAccessToken } from "../auth/store";
import { axiosInstance } from "./axios";

export const createRecharge = async (data: any) => {
    const token = getAccessToken();
    const response = await axiosInstance.post("/leads/createRechargeController", data, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    return response.data;
}

export const getAllLeads = async (filters?: any) => {
    const token = getAccessToken();
    const response = await axiosInstance.get("/leads/getAll",
         { params: filters,
            headers: token ? 
            { Authorization: `Bearer ${token}` } : {} });
    return response.data;
}

export const updateLeadLog = async ( data: any) => {
    const token = getAccessToken();
    const response = await axiosInstance.patch(`/leads/updateLeadController`, data, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    return response;
}

export const createRechaged = async (data: any)=>{
    const token = getAccessToken();
    const resp = await axiosInstance.post(`/leads/createRechargeController`, data,
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
    );
    return resp
}

export const updateLeadStatus = async (data: any)=>{
    const token = getAccessToken();
    const resp = await axiosInstance.patch(`/leads/updateLeadStatusController`, data,
        {headers: token ? {Authorization: `Bearer ${token}`}: {}}
    );
    return resp
}

export const getPaymentLog = async (query: any)=>{
    const token = getAccessToken();
    const resp = await axiosInstance.get('/leads/getPaymentLogController',{
        params:query,
        headers: token ? {Authorization: `Bearer ${token}`}:{}
    });
    return resp
}

export const updatePaymentStatus = async (
  rechargeId: string,
  status: string,
  utr: string,
  payerVpa?: string          // ← naya optional param
) => {
  const token = getAccessToken();
  const resp = await axiosInstance.patch("/leads/updateRechargeStatus",
    {
      rechargeId,
      status,
      ...(utr ? { utr } : {}),
      ...(payerVpa ? { payerVpa } : {}),   // ← body mein add
    },
    { headers: token ? { Authorization: `Bearer ${token}` } : {} }
  );
  return resp;
};

export const sendOTPLead = async (phone: string)=>{
    const token = getAccessToken();
    const resp = await axiosInstance.post("/leads/sendOTpController", {
        phone
    },{
        headers: token ? {Authorization: `Bearer ${token}`}:{}
    });
    return resp
}

export const verifyOtpLead = async (data: any)=>{
    const token = getAccessToken();
    const resp = await axiosInstance.post("/leads/verifyOTPController", {
        phone: data.phone,
        otp: data.otp

    },{
        headers: token ? {Authorization: `Bearer ${token}`}:{}
    });
    return resp
}

export const verifyLead = async (leadLogId: string, note?: string | null) => {
  const token = getAccessToken();
  const resp = await axiosInstance.post(
    "/leads/verifyLeadLogController",
    { leadLogId, note },                                // 👈 note add
    { headers: token ? { Authorization: `Bearer ${token}` } : {} }
  );
  return resp;
};

export const downloadRechargeReceipt = async (rechargeId: string): Promise<Blob> => {
  const token = getAccessToken();
  const resp = await axiosInstance.get(`/leads/recharge/${rechargeId}/receipt`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    responseType: "blob", // 🔑 YE missing tha — isi wajah se blank
  });
  return resp.data as Blob;
};