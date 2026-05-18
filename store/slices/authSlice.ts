import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AuthState, User } from "@/types/auth";

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

export const loginUser = createAsyncThunk<
  User,
  { username: string; password: string; expiresInMins?: number },
  { rejectValue: string }
>("auth/loginUser", async (credentials, { rejectWithValue }) => {
  try {
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...credentials, expiresInMins: 30 }),
      credentials: "omit", // Use omit unless API strictly requires include for cookies across origin
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      return rejectWithValue(errorData?.message || "Invalid credentials. Please try again.");
    }

    const data: User = await response.json();
    return data;
  } catch (err: any) {
    return rejectWithValue(err.message || "Failed to login");
  }
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      if (typeof window !== "undefined") {
        localStorage.removeItem("nexadmin_user");
      }
    },
    hydrateAuth: (state, action: PayloadAction<User>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
        if (typeof window !== "undefined") {
          localStorage.setItem("nexadmin_user", JSON.stringify(action.payload));
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Login failed";
      });
  },
});

export const { logout, hydrateAuth } = authSlice.actions;
export default authSlice.reducer;
