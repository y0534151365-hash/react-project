import { apiBaseUrl } from "../config/env";

export const login = async (email: string, password: string) => {
const response = await fetch(`${apiBaseUrl}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, password }),
  }).catch((error) => {
    console.error("Error during login request:", error);
    throw error;//הפניה לדף 404
  });
  return response.json();


}
  export const registerCostumer = async (name: string, email: string, password: string) => {
    const response = await fetch(`${apiBaseUrl}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      }).catch((error) => {
        console.error("Error during register request:", error);
        throw error;//הפניה לדף 404
      }); 
      return response.json();
    }