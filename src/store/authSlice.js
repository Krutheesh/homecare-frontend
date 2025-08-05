// src/utils/authSlice.js
import { createSlice } from '@reduxjs/toolkit';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    loading: false,
    error: null,
    authChecked: false,
  },
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    authFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addUser: (state, action) => {
      state.user = action.payload;
      state.loading = false;
      state.error = null;
      state.authChecked = true;
    },
    removeUser: (state) => {
      state.user = null;
      state.loading = false;
      state.error = null;

      state.authChecked = true; 
    },
  },
});

export const { authStart, authFailure, addUser, removeUser } = authSlice.actions;
export default authSlice.reducer;
