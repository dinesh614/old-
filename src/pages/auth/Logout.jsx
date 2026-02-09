import { useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../redux/slices/loginAuthSlice";

const INACTIVITY_LIMIT = 10 * 60 * 1000; // 10 minutes

const useIdleLogout = () => {
  const dispatch = useDispatch();
  const timerRef = useRef(null);

  const resetTimer = () => {
    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      localStorage.removeItem("token");
      dispatch(logout());
      window.location.href = "/login";
    }, INACTIVITY_LIMIT);
  };

  useEffect(() => {
    const events = ["mousemove", "keydown", "click", "scroll"];

    events.forEach((event) =>
      window.addEventListener(event, resetTimer)
    );

    resetTimer(); // start timer

    return () => {
      events.forEach((event) =>
        window.removeEventListener(event, resetTimer)
      );
      clearTimeout(timerRef.current);
    };
  }, []);
};

export default useIdleLogout;