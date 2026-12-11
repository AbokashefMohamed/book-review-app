import { createSlice, PayloadAction } from '@reduxjs/toolkit'; 
import { Review } from '../../types/reviewType'; 


interface ReviewState {
  reviews: Review[]; // An array of reviews
  reviewLoading: boolean;
}


const initialState: ReviewState = {
  reviews: [], // No reviews in the list at the start
  reviewLoading: false,
};

// Make a slice for reviews
const reviewSlice = createSlice({
  name: 'reviews', 
  initialState, 
  reducers: {
    // Reducer to set the reviews
    setReviews: (state, action: PayloadAction<Review[]>) => {
      state.reviews = action.payload; // Update the reviews with the payload
      state.reviewLoading = false;
    },
    // Reducer to add a new review
    addReview: (state, action: PayloadAction<Review>) => {
      state.reviews.push(action.payload); // Add the review to the list
      state.reviewLoading = false;
    },
    // Reducer to update a review
    updateReview: (state, action: PayloadAction<Review>) => {
      const index = state.reviews.findIndex((r) => r._id === action.payload._id); // Find the index of the review to update
      if (index !== -1) {
        state.reviews[index] = action.payload; // Update the review if it was found
      }
    },
    // Reducer to delete a review
    deleteReview: (state, action: PayloadAction<string>) => {
      state.reviews = state.reviews.filter((r) => r._id !== action.payload); // Remove the review with the id
    },
    setReviewLoading: (state, action: PayloadAction<boolean>) => {
      state.reviewLoading = action.payload;
    },
  },
});


export const { setReviews, addReview, updateReview, deleteReview, setReviewLoading } = reviewSlice.actions;


export default reviewSlice.reducer;
