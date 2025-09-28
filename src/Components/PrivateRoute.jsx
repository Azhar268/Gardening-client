import { useContext } from "react";
import { Navigate, useLocation } from "react-router";
import { AuthContext } from "../Provider/AuthContext";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext); 
  const location = useLocation();

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>; 
  }

  return user ? children : <Navigate to="/signin" state={{ from: location }} replace />;
};

export default PrivateRoute;
