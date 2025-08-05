// src/hooks/useFetchAllEmployees.js
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import {
  employeesFetchStart,
  employeesFetchFailure,
  addEmployees,
} from "../store/employeesSlice";
import { fetchAllEmployees } from "../services/authService";

const useFetchAllEmployees = () => {
  const dispatch = useDispatch();
  const { allEmployees, loading, error } = useSelector((state) => state.employees);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        dispatch(employeesFetchStart());
        const employees = await fetchAllEmployees();
        dispatch(addEmployees(employees));
      } catch (err) {
        dispatch(employeesFetchFailure(err.message));
      }
    };

    fetchEmployees();
  }, [dispatch]);

  return { allEmployees, loading, error };
};

export default useFetchAllEmployees;
