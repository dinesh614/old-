// 1. React core
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

// 2. Third-party libraries
import { jwtDecode } from "jwt-decode";
import {
  ProgressSpinner,
  Password,
  FloatLabel,
  InputText,
  InputOtp,
  Button,
} from "../../components/ui/primereact";

// 3. Internal UI components
import { useToast } from "../../components/services/ToastContext";
import { isValidEmail } from "../../utils/validation";
import { format } from "../../utils/helper";
import { loginSuccess } from "../../redux/slices/loginAuthSlice";
import { validateUser, validateOtp } from "../../services/authServices";

import bgImage from '../../asset/images/background2.jpg';

const Login = () => {
  const navigate = useNavigate();
  const {showToast} = useToast();
  const dispatch = useDispatch();
  const emailRef = useRef(null);
  const otpRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [minute, setMinute] = useState(4);
  const [seconds, setSeconds] = useState(59);
  const [show, setShow] = useState(false);
  const [isLoader, setIsLoader] = useState(false);

  useEffect(() => {
    if (!show) {
      emailRef?.current?.focus();
    } else {
      otpRef?.current?.focus();
    }
  }, []);

  useEffect(() => {
    if (!show) return;

    const timer = setInterval(() => {
      setSeconds((prevSec) => {
        if (prevSec === 0) {
          setMinute((prevMin) => {
            if (prevMin === 0) {
              setShow(false);
              clearInterval(timer);
              return 0;
            }
            return prevMin - 1;
          });
          return 59;
        }
        return prevSec - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [show]);

  const handleValidateUser = async (e) => {
    try {
      e.preventDefault();
      setIsLoader(true);
      const resp = await validateUser({
        email: email,
        password: password,
      });

      if (!resp?.data?.success) {
        showToast("info", "Validation Failed", resp.data.message);
        setEmail("");
        setPassword("");
      } else {
        setDisplayName(resp?.data?.user);
        setShow(true);
        showToast("success", "Validation Successful", "Please enter the OTP");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoader(false);
    }
  };

  const handleOtp = async (e) => {
    try {
      e.preventDefault();
      setIsLoader(true);
      const response = await validateOtp({
        email: email,
        password: password,
        otp: otp,
      });

      if (!response.data.success) {
        showToast("info", "Invalid Otp", " Please enter valid otp");
        setOtp("");
      } else {
        const token = response.data.token;
        localStorage.setItem("token", response.data.token);
        const decoded = jwtDecode(response.data.token);
        dispatch(loginSuccess({ token, user: decoded }));
        navigate("/dashboard");
      }
    } catch (error) {
      console.log(error);
    }
  };

return (
  <div className="min-h-screen flex justify-content-center align-items-center"
  style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover'
  }}>
    {isLoader && (
      <div className="absolute">
        <ProgressSpinner />
      </div>
    )}

    <form
      onSubmit={!show ? handleValidateUser : handleOtp}
      className="surface-card p-4 shadow-2 border-round w-full sm:w-20rem"
    >
      <div className="flex flex-column align-items-center gap-4">
        <i className="pi pi-user text-5xl text-primary"></i>
       
        {!show ? (
          <>
            <FloatLabel className="w-full">
              <InputText
                id="email"
                value={email}
                ref={emailRef}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-inputtext-lg"
                required
              />
              <label htmlFor="email">Email</label>
            </FloatLabel>

            <FloatLabel className="w-full p-inputtext-lg">
              <Password
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                feedback={false}
                toggleMask
                required
              />
              <label htmlFor="password">Password</label>
            </FloatLabel>
          </>
        ) : (
          <>
            <label htmlFor="otp">{displayName}</label>
              <InputOtp
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.value)}
                ref={otpRef}
                length={6}
                integerOnly
                className="w-full p-inputtext-lg"
                required
              />

            <span className="text-sm text-500">
              {format(minute)}:{format(seconds)}
            </span>
          </>
        )}

        <Button
          type="submit"
          label={!show ? "Login" : "Verify OTP"}
          className="w-full"
        />
      </div>
    </form>
  </div>
);
};

export default Login;
