import api from "./api";

export const validateUser = (data) => api.post("/auth/login", data);
export const validateOtp = (data) => api.post("/auth/otp",data);




//add
export const addCommodity =(data) => api.post("/insert",data);


export const getCommodities = (data) => api.post("/tableData",data);



export const logoutUser = () => api.post("/auth/logout");