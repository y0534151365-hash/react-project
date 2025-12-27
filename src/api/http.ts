import axios from "axios";
import { apiBaseUrl } from "../config/env";
import { getFromStorage } from "../utils/storage";
import store from "../store";

export const http = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

http.interceptors.request.use((config)=>{
    const state = store.getState();
    const token = state.auth.token || getFromStorage("token");

    if(token){
      console.log("Attaching token to request:", token);
        config.headers.Authorization=`Bearer ${token}`;
    }
    return config;
});
export default http;