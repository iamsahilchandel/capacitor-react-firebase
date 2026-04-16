import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserProfile } from "@/shared/types";

interface AuthState {
  /** Whether the auth state has been resolved (Firebase onAuthStateChanged fired) */
  isInitialized: boolean;
  /** Whether the user has a valid session */
  isAuthenticated: boolean;
  /** User profile returned from our backend after token verification */
  user: UserProfile | null;
  /** Firebase ID token — refreshed automatically, cached here for convenience */
  token: string | null;
}

const initialState: AuthState = {
  isInitialized: false,
  isAuthenticated: false,
  user: null,
  token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    /** Called after Firebase onAuthStateChanged resolves (regardless of login status) */
    setInitialized(state) {
      state.isInitialized = true;
    },

    /** Called after backend verifies the token and returns the user profile */
    login(state, action: PayloadAction<{ user: UserProfile; token: string }>) {
      state.isAuthenticated = true;
      state.user = action.payload.user;
      state.token = action.payload.token;
    },

    /** Clear all auth state on sign out */
    logout(state) {
      state.isAuthenticated = false;
      state.user = null;
      state.token = null;
    },

    /** Update the cached token (e.g., after Firebase auto-refresh) */
    setToken(state, action: PayloadAction<string>) {
      state.token = action.payload;
    },
  },
});

export const { setInitialized, login, logout, setToken } = authSlice.actions;

export const authReducer = authSlice.reducer;
