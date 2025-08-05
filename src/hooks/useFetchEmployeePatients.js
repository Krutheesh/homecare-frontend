// src/hooks/useFetchEmployeePatients.js
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  patientsFetchStart,
  addEmployeePatients,
  patientsFetchFailure,
} from "../store/patientSlice";
import { getAllVisitsByEmployee } from "../services/patientService";

const useFetchEmployeePatients = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchPatients = async () => {
      dispatch(patientsFetchStart());
      try {
        const res = await getAllVisitsByEmployee();
        console.log("Fetched Patients:", res);
        dispatch(addEmployeePatients(res.data || []));
      } catch (err) {
        dispatch(
          patientsFetchFailure(err?.response?.data?.message || "Failed to fetch patients")
        );
      }
    };

    fetchPatients();
  }, [dispatch]);
};

export default useFetchEmployeePatients;
