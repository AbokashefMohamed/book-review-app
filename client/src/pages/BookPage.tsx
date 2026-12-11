
import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom'; 
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store'; 
import { setSelectedBook } from '../store/slices/bookSlice'; 
import BookDetail from '../components/BookDetails'; 
import ReviewList from '../components/ReviewList'; 
import ReviewForm from '../components/ReviewForm'; 
import { setReviews } from '../store/slices/reviewSlice'; 
import { Item } from '../types/bookType';
import { Review } from '../types/reviewType'; 
import useGet from '../Hooks/useGet';


const BookPage: React.FC = () => {
  const { bookId } = useParams<{ bookId: string }>(); // Get the book id from the url with useParams
  const { reviewLoading, reviews  } = useSelector((state: RootState) => state.reviews);
  const dispatch = useDispatch(); // Make redux dispatch to send actions
  const { selectedBook } = useSelector((state: RootState) => state.books); // Get the chosen book from the Redux state
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth); // Get auth and user info from Redux
  const BASE_URL = import.meta.env.VITE_DATABASE_API_URL; 
  const BOOK_URL = import.meta.env.VITE_BOOKS_API_URL;
  // Get the book data from the Google Books API
  const { data: bookData, error: bookError, loading: bookLoading } = useGet<Item>(
    bookId ? `${BOOK_URL }/${bookId}` : '' // Api call to get the book by id
  , true);
  // Get the reviews of the chosen book from the API
  const { data: reviewsData, fetchData } = useGet<Review[]>(
    bookId
      ? `${BASE_URL}/review/book/${bookId}` // Api call to get the reviews for the book id
      : '', 
    true
  );

  const filteredReviews = Array.isArray(reviews)
    ? reviews.filter((review) => review.bookId === selectedBook?.id)
    : [];

  useEffect(() => {
    const fetchBookData = async () => {
  
      try {
        if (bookId && bookData) {
          const book = { // Make a book object from the Google Books data
            id: bookData.id,
            title: bookData.volumeInfo?.title || 'Ingen titel', 
            authors: bookData.volumeInfo?.authors || [], 
            description: bookData.volumeInfo?.description || 'Ingen beskrivning', 
            image: bookData.volumeInfo?.imageLinks?.thumbnail || '', 
          };
          dispatch(setSelectedBook(book)); // Dispatch an action to save the chosen book in Redux
        }

        
      // Do not call setReviews here, it would overwrite the current state
      if (bookId && reviewsData) {
        dispatch(setReviews(reviewsData || [])); 
      }

      } catch (error) {
        console.error('Fel vid hämtning av bokdata:', error);
        
      }
      
    };

    fetchBookData(); // Get the book data and the reviews
  }, [bookData, bookId, reviewsData, dispatch, reviewLoading]); // Run again if one of these values changes
  
  // Show a spinner while the book is loading
  if (bookLoading) 
    return (
    <div className=" flex justify-center items-center">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
    </div>
  );
  

  if (bookError) return <div>Fel: {bookError}</div>;
  

  if (!selectedBook) return <div>Ingen bok hittades</div>;

  return (
    
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-2xl">
      <BookDetail /> 
  
      <h2 className="text-3xl font-bold text-gray-800 mt-8 border-b pb-2">Recensioner</h2> 
      <div className="mt-4">
        <ReviewList reviews={filteredReviews}/> 
      </div>
      {!user && <p> Vänligen <Link to="/login" className="decoration-blue-900 underline link-text-color">logga in</Link> för att skicka en recension.</p>} 
    
      {isAuthenticated && (
        <div className="mt-6 bg-gray-100 p-4 rounded-xl shadow-md">
          <h3 className="text-xl font-semibold text-gray-700 mb-3">Skriv en recension</h3> 
          <ReviewForm bookId={bookId!} refetchReviews={fetchData} /> 
        </div>
      )}
    </div>
  );
};

export default BookPage;  
