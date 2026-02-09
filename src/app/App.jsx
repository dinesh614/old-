// 1. React and Redux core
import { useEffect } from "react";
import { useDispatch } from "react-redux";

// 2. Third-party libraries


// 3. Internal UI components
import { restoreLogin } from "../redux/slices/loginAuthSlice";
import useInternetStatus from "../components/services/useInternetStatus";
import useIdleLogout from "../pages/auth/Logout";
import AppRoutes from "../routes/AppRoutes";

const App = () => {
  const dispatch = useDispatch();

  useEffect(()=>{
    const token = localStorage.getItem('token');
    if(token){
      dispatch(restoreLogin({token}))
    }
  },[])

  useInternetStatus(); // to check internet status
  useIdleLogout();

  return (
    <>
      <AppRoutes/>   {/*   Route page */}
    </>
  );
};

export default App;
