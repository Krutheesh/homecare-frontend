// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { loginUser } from "../services/authService"; // your method
// import { authStart, authFailure, addUser } from "../store/authSlice";
// import { getFriendlyFirebaseError } from "../utils/error"; // your error handling utility
// const useLogin = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const login = async (data) => {
    
//     try {
//       dispatch(authStart());
      
//       const user = await loginUser(data.email,data.password); // returns userCredential
//       const { uid, email, displayName, photoURL } = user;
//       dispatch(addUser({ uid, email, displayName, photoURL })); // extract res.user
//       // toast.success("Login successful");
//       navigate("/dashboard"); // change route as needed
//     } catch (err) {
//       console.error("Login error:", err);
//       const friendlyMessage = getFriendlyFirebaseError(err);
//       dispatch(authFailure(friendlyMessage));
//       // toast.error(friendlyMessage);
//     }
//   };

//   return { login };
// };

// export default useLogin;


// src/hooks/useLogin.js
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { authStart, authFailure, addUser } from "../store/authSlice";
import { loginService } from "../services/authService";

const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const login = async (credentials) => {
    try {
      dispatch(authStart());

      const user = await loginService(credentials);
      console.log("Logged in user:", user);
      dispatch(addUser(user));
      navigate("/dashboard");
    } catch (err) {
      const message =
        err?.response?.data?.message || "Login failed. Try again.";
      dispatch(authFailure(message));
    }
  };

  return { login };
};

export default useLogin;
