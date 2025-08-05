// src/services/resetService.js
import axios from "axios";
const BASE_URL = "http://localhost:5000/api/employee";
export const resetPassword = async (token, password,confirmPassword) => {
  const response = await axios.post(`${BASE_URL}/reset-password/${token}`, { password,confirmPassword});
  return response.data;
};
