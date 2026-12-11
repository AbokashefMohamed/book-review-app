import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types/authType';

const storedUser = localStorage.getItem("user");
// Start auth state
interface AuthState {
  user: User | null; 
  isAuthenticated: boolean; // If the user is logged in or not
  loading: boolean; // If an auth process is running
  error: string | null; 
}

// Start state for auth
const initialState: AuthState = {
  user: storedUser ? JSON.parse(storedUser) : null, // No user is logged in
  isAuthenticated: !!storedUser, // The user is not logged in
  loading: false, // Nothing is loading
  error: null, // No error message
};

// Make a slice for auth
const authSlice = createSlice({
  name: 'auth', // Name of the slice
  initialState,
  reducers: {
    // Reducer for a successful login
    loginSuccess: (state, action: PayloadAction<User>) => {
      state.user = action.payload; // Set the user info from the payload
      state.isAuthenticated = true; // Set the user as logged in
      state.loading = false; // Stop loading
      state.error = null; // Clear any error
    },
    // Reducer for a successful register
    registerSuccess: (state, action: PayloadAction<User>) => {
      state.user = action.payload; 
      state.isAuthenticated = true; 
      state.loading = false; 
    },
    // Reducer for logout
    logout: (state) => {
      state.user = null; // Clear the user info
      state.isAuthenticated = false; 
    },
  },
});


export const {
  loginSuccess,
  registerSuccess,
  logout,
} = authSlice.actions;

// Export the reducer to use in the store
export default authSlice.reducer;
