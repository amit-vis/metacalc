import { axiosInstance } from "./axios"

export const leadForm = async (data: any)=>{
    const res = await axiosInstance.post("/leads/createLeadController", data)
    return res
}

export const getCityState = async (pincode: string)=>{
    const checkPincode = /^\d{6}$/;
    if(!checkPincode.test(pincode)){
        throw new Error("Invalid pincode format. Must be 6 digits.")
    }
    const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
    const jsonData = await response.json();
    const data = jsonData[0];
    if (data.Status === "Error" || !data.PostOffice || data.PostOffice.length === 0) {
        throw new Error("Pincode not found"); // Direct throw, no 'return' needed
    }

    return {
        city: data.PostOffice[0].District,
        state: data.PostOffice[0].State
    }
}