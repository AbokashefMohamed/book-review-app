import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom';
import { logout } from '../store/slices/authSlice';
import { RootState } from '../store/store';

const LogoutButton = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth); // Get the auth info from the redux store
  const dispatch = useDispatch(); // Make the dispatch function to send actions
  const navigate = useNavigate(); 

  // Handle logout
  const handleLogout = () => {
    dispatch(logout()); // Send the logout action to redux

    localStorage.removeItem("token"); 
    localStorage.removeItem("user"); 
    localStorage.removeItem("username"); 
    localStorage.removeItem("Email"); 

    navigate("/login"); 
  }

  return (
    <button onClick={handleLogout} className='cursor-pointer px-1 py-1 w-full'>
        {isAuthenticated ? "Logga ut" : "Logga in"}
    </button>
  )
}

export default LogoutButton