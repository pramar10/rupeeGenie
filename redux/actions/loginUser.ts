import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axiosInstance";
import { saveTokens, saveUser } from "@/utils/secureStorage";
import { LOGIN } from "../endpoints";
import { LoginRequest, LoginResponse } from "../types";

export const loginUser = createAsyncThunk<LoginResponse, LoginRequest>(
  "auth/loginUser",
  async ({ phone, password }: LoginRequest, thunkAPI) => {
    try {
      const res = await api.post(LOGIN, { phone, password });
      const data = res.data;
      await saveTokens(data.accessToken, data.user.refreshToken);
      await saveUser(data.user);
      return data;
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please try again.";
      return thunkAPI.rejectWithValue(message);
    }
  }
);
