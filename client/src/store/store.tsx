import { configureStore } from '@reduxjs/toolkit'; 
import authReducer from './slices/authSlice'; 
import bookReducer from './slices/bookSlice'; 
import reviewReducer from './slices/reviewSlice'; 

// Make the Redux store with the reducers
export const store = configureStore({
  reducer: {
    auth: authReducer, // Reducer for auth
    books: bookReducer, // Reducer for books
    reviews: reviewReducer, // Reducer for reviews
  },
});

// Export RootState as the type of the global state
export type RootState = ReturnType<typeof store.getState>; 


export type AppDispatch = typeof store.dispatch;
