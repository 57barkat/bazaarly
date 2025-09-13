import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { RegisterState, RegisterFields, RegisterResponse } from './types';
import { registerAPI } from './registerAPI';

const initialState: RegisterState = {
  user: null,
  status: 'idle',
  error: null,
};

export const register = createAsyncThunk<RegisterResponse, RegisterFields>(
  'auth/register',
  async (fields, thunkAPI) => {
    try {
      return await registerAPI(fields);
    } catch (err: any) {
      return thunkAPI.rejectWithValue(err.response?.data || 'Registration failed');
    }
  },
);

const registerSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload as string;
      });
  },
});

export default registerSlice.reducer;
