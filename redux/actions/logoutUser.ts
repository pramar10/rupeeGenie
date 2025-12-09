import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axiosInstance";
import { getRefreshToken } from "@/utils/secureStorage";
import { LOGOUT } from "../endpoints";

export const logoutUser = createAsyncThunk('auth/logout', async (_, thunkAPI) => {
  try {
    const refreshToken = await getRefreshToken()
    const res = await api.post(LOGOUT, { refreshToken });
  } catch (err: any) {
    const message =
      err?.response?.data?.message ||
      err?.message ||
      'Logout failed. Please try again.';
    return thunkAPI.rejectWithValue(message);
  }
});
