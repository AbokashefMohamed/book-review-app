import React, { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from '../store/store';

// Props type for the component
interface ProtectedRouteProps {
  children: ReactNode; 
}

// Route that only logged in users can open
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({children}) => {
  // Check in the redux store if the user is logged in
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  // If the user is logged in, show the children
  // If not, send the user to the login page
  return <>{isAuthenticated ? children : <Navigate to="/login" />}</>;
};

export default ProtectedRoute;