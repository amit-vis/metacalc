import axios from "axios";
import { getAccessToken, setAccessToken, setUser } from "../auth/store";
import { axiosInstance } from "./axios"
import { toError } from "./auth";

export const adminloggedin = async (loginData: any) => {
  try {
    const { data } = await axios.post("/api/auth/admin", {
      email: loginData.email,
      password: loginData.password,
    }, { timeout: 15000 });
    return data;   // <-- ye return missing tha
  } catch (error) {
    // backend ka asli message nikaalo
    console.error(error)
    if (axios.isAxiosError(error) && error.response?.data?.message) {
      throw new Error(error.response.data.message);
    }
    // throw toError(error, "Login failed. Please try again.");
  }
};

export const searchUsers = async (search: string) => {
    const token = getAccessToken();
    const res = await axiosInstance.get(`/admin/getSellersController?search=${search}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.data;
}

export const getUserAddresses = async (userId: string)=>{
    const token = getAccessToken();
    const res = await axiosInstance.get(`/admin/getAddressesController?userId=${userId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return res.data;
}