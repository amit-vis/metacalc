import { getAccessToken, setAccessToken, setUser } from "../auth/store";
import { axiosInstance } from "./axios"

export const adminloggedin = async (loginData: any)=>{
    const res = await axiosInstance.post("/admin/login", {
        email: loginData.email,
        password: loginData.password
    });
    setAccessToken(res.data?.accessToken);
    setUser(res.data?.user);
    return res
}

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