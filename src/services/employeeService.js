import api from "./api";

export const addEmployee = async (employeeData) => {
  const response = await api.post(`/employee/create`, employeeData);
  console.log("Employee added:", response.data);
  return response.data;
};
