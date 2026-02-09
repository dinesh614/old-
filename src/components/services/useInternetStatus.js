import { useEffect } from "react";
import { useToast } from "./ToastContext";

const useInternetStatus = () => {
  const {showToast} = useToast();
    
  useEffect(() => {
    const handleOnline = () => {
      showToast("success", "Internet is Connected","");
    };

    const handleOffline = () => {
      showToast("error", "Oops Internet Disconnected, Please check");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);
};

export default useInternetStatus;
