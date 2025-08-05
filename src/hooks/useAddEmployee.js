import { useState } from "react";
import { addEmployee } from "../services/employeeService";
import toast from "react-hot-toast";

const useAddEmployee = () => {
  const [loading, setLoading] = useState(false);

  const submitEmployee = async (employeeData) => {
    setLoading(true);
    try {
      const res = await addEmployee(employeeData);
      toast.success("Employee added successfully");
      return res;
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || "Failed to add employee";
      toast.error(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return { submitEmployee, loading };
};

export default useAddEmployee;
