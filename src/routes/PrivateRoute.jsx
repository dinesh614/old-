
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";


const PrivateRoute = ({children}) =>{

    const isAuthenticated = useSelector((state) => state.loginAuth.isAuthenticated);
console.log("isAuthenticated",isAuthenticated);
       return isAuthenticated ? children : <Navigate to ="/login" replace />;
}

export default PrivateRoute;