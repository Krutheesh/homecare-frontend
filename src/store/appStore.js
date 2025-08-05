// src/store/appStore.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import patientReducer from "./patientSlice";
import employeesReducer from "./employeesSlice"; // Ensure this import matches the file name
const appStore = configureStore({
  reducer: {
    auth: authReducer,
    patients: patientReducer,
    employees:employeesReducer
  },
});

export default appStore;
