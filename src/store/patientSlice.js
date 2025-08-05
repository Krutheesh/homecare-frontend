import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  employeePatients: [],
  allPatients: [],
  loading: false,
  error: null,
};

const patientSlice = createSlice({
  name: "patients",
  initialState,
  reducers: {
    patientsFetchStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    addEmployeePatients: (state, action) => {
      state.employeePatients = action.payload;
      state.loading = false;
    },

    addAllPatients: (state, action) => {
      state.allPatients = action.payload;
      state.loading = false;
    },

    patientsFetchFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    clearPatients: (state) => {
      state.employeePatients = [];
      state.allPatients = [];
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  patientsFetchStart,
  addEmployeePatients,
  addAllPatients,
  patientsFetchFailure,
  clearPatients,
} = patientSlice.actions;

export default patientSlice.reducer;
