// import { auth } from "../firebase/firebase";
// import { signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from "firebase/auth";

// export const loginUser = (email, password) => {
//   console.log("Logging in with:", email, password);
//   const data = signInWithEmailAndPassword(auth, email, password);
//   console.log("user data:", data);

//   return data
// };

// export const logoutUser = () => {
//   return signOut(auth);
// };

// export const resetPassword = (email) => {
//   return sendPasswordResetEmail(auth, email);
// };

// src/services/authService.js


// src/services/authService.js
import api from "./api";

export const loginService = async (credentials) => {
  const response = await api.post("/employee/login", credentials);
  return response.data.employee; // assuming your backend sends employee object here
};


export const getProfile = async () => {
  console.log("Fetching profile...");
  const response = await api.get("/employee/profile");
  console.log(response.data.employee) // assumes your route is /auth/profile
  return response.data.employee; // based on your controller structure
};


export const logout = async () => {
  const { data } = await api.post("/employee/logout");
  return data;
};

export const fetchAllEmployees = async () => {
  const response = await api.get("/employee/get-all-employees");
  return response.data.data; // Assuming employees are returned inside `data`
};


export const forgotPassword = async (email) => {
  const response = await api.post("/employee/forgot-password", { email });
  return response.data; // You can customize this if your API responds differently
};