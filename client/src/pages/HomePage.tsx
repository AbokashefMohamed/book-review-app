

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store/store";
import { setSearchResults } from "../store/slices/bookSlice";
import SearchBar from "../components/SearchBar";
import BookList from "../components/BookList";
import { BookItem, Book, Item } from "../types/bookType";

import Pagination from "../components/Pagination";
import useGet from "../Hooks/useGet";

const HomePage: React.FC = () => {
  const dispatch = useDispatch();
  const { searchResults } = useSelector((state: RootState) => state.books); // Get the search results from the Redux store
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); // Choose the number of books per page
  const [query, setQuery] = useState(""); // Search text to get books
  const BOOK_URL = import.meta.env.VITE_BOOKS_API_URL;
  // Use the useGet hook to get books from the Google Books API
  const { data: bookData, error, loading } = useGet<BookItem>(
    query
      ? `${BOOK_URL}?q=${query}&startIndex=${
          (currentPage - 1) * itemsPerPage
        }&maxResults=${itemsPerPage}`
      : `${BOOK_URL}?q=category:romance&love&action&drama&startIndex=${
          (currentPage - 1) * itemsPerPage
        }&maxResults=${itemsPerPage}`,
    false
  );

  // Update the books in the Redux store when new data comes
  useEffect(() => {
    if (bookData && bookData.items) {
      const books: Book[] = bookData.items.map((item: Item) => ({
        id: item.id,
        title: item.volumeInfo.title,
        authors: item.volumeInfo.authors || [],
        description: item.volumeInfo.description || "",
        image: item.volumeInfo.imageLinks?.smallThumbnail || "",
      }));
      dispatch(setSearchResults(books)); // Update the Redux store with the books
    }
  }, [bookData, dispatch]);

  // Handle search by updating the query
  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery); // Update the query to run useGet and get new books
  };
 
  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {loading && (
        <div className="flex justify-center items-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      <BookList books={searchResults} />
      <Pagination
          isLoading={loading}
          totalItems={bookData.totalItems}
          currentPage={currentPage}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
          onItemsPerPageChange={(newItemsPerPage) => {
            setItemsPerPage(newItemsPerPage);
            setCurrentPage(1); 
          }}
        />
    </div>
  );
};

export default HomePage;
