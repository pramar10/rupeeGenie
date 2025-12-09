import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "@/api/axiosInstance";
import { saveTokens } from "@/utils/secureStorage";
import { USER_DATA } from "../endpoints";

export const getUserData = createAsyncThunk('/userData', async ({id }, thunkAPI) => {
  try {
    const res = await api.get(USER_DATA, { id });
    const data = res.data
    // await saveTokens(data.accessToken, data.user.refreshToken);
    return data;
  } catch (err: any) {
    const message = 'Get User Data failed. Please try again.';
    return thunkAPI.rejectWithValue(message);
  }
});
