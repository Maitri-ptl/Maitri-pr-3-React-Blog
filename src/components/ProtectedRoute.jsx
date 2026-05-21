import { useAuth } from '../context/AuthContext'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({children}) => {
  const {user} = useAuth();

  if(user){
    return children        //agar login ho to hi page ko access dena
  }else{
    return <Navigate to='/login' />  // agar login nahi hai to login page pe redirect karo
  }
  
}

export default ProtectedRoute
