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
    return response.data;
}