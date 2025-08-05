// hooks/useFetchAllPatients.js
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  addAllPatients,
  patientsFetchStart,
  patientsFetchFailure,
} from "../store/patientSlice";
import { getAllVisits } from "../services/patientService";

const useFetchAllPatients = (shouldFetch = true) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!shouldFetch) return;

    const fetchPatients = async () => {
      dispatch(patientsFetchStart());
      try {
        const data = await getAllVisits();
        dispatch(addAllPatients(data.data));
      } catch (err) {
        dispatch(patientsFetchFailure(err?.response?.data?.message || "Failed to fetch patients"));
      }
    };

    fetchPatients();
  }, [dispatch, shouldFetch]);
};

export default useFetchAllPatients;
