// src/services/patientService.js
import api from "./api"; // importing your configured axios instance

export const createVisitWithPatient = async (data) => {
  const response = await api.post("/visit/create", data);
  console.log("Response from createVisitWithPatient:", response);
  return response.data;
};

export const addVisitForExistingPatient = async (data) => {
  const response = await api.post("/visit/add-existing-patient", data);
  return response.data;
};

export const editVisitDateTime = async (data) => {
  const response = await api.put("/visit/edit-date-time", data);
  return response.data;
};

export const getAllVisits = async () => {
  const response = await api.get("/visit/get-all-visits");
  return response.data;
};

export const getAllVisitsByEmployee = async () => {
  const response = await api.get("/visit/get-all-visits-employee");
  return response.data;
};
