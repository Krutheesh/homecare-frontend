import { createSlice } from "@reduxjs/toolkit";

const employeesSlice = createSlice({
  name: "employees",
  initialState: {
    allEmployees: [],
    loading: false,
    error: null,
  },
  reducers: {
    employeesFetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    addEmployees: (state, action) => {
      state.allEmployees = action.payload;
      state.loading = false;
    },
    employeesFetchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    clearEmployees: (state) => {
      state.allEmployees = [];
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  employeesFetchStart,
  addEmployees,
  employeesFetchFailure,
  clearEmployees,
} = employeesSlice.actions;

export default employeesSlice.reducer;
