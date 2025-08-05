// src/hooks/useAddNewPatient.js
import { useState } from "react";
import { createVisitWithPatient } from "../services/patientService";
import toast from "react-hot-toast";

const useAddNewPatient = () => {
  const [loading, setLoading] = useState(false);

  const handleAddNewPatient = async (formData, onSuccess) => {
    setLoading(true);
    try {
      const data = await createVisitWithPatient(formData);
      toast.success(data.message || "New patient visit created successfully");
     
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add new patient");
    } finally {
      setLoading(false);
    }
  };

  return { handleAddNewPatient, loading };
};

export default useAddNewPatient;
