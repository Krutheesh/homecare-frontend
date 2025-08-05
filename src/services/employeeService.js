import api from "./api";

export const addEmployee = async (employeeData) => {
  const response = await api.post(`/create`, employeeData);
  return response.data;
};
