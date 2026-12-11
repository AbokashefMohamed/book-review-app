import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Book, BookState } from '../../types/bookType'; 

// Start state for the books
const initialState: BookState = {
  searchResults: [], // Start with an empty list of search results
  selectedBook: null, // No book is chosen at the start
};

// Make a slice for the book data
const bookSlice = createSlice({
  name: 'books', // Name of the slice
  initialState, // Set the start state
  reducers: {
    // Reducer to set the search results
    setSearchResults: (state, action: PayloadAction<Book[]>) => {
      state.searchResults = action.payload; // Update the search results with the payload
    },
    // Reducer to set the chosen book
    setSelectedBook: (state, action: PayloadAction<Book>) => {
      state.selectedBook = action.payload; // Update the chosen book with the payload
    },
  },
});


export const { setSearchResults, setSelectedBook } = bookSlice.actions;

// Export the reducer to use in the store
export default bookSlice.reducer;
