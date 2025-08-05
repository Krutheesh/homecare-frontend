// // src/pages/RootRedirect.jsx
// import { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { onAuthStateChanged } from "firebase/auth";
// import { useDispatch, useSelector } from "react-redux";
// import { auth } from "../firebase/firebase";
// import { addUser, removeUser } from "../store/authSlice";

// const RootRedirect = () => {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const { user } = useSelector((state) => state.auth);

//   // 👉 Sync Firebase auth state to Redux and redirect
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
//       if (firebaseUser) {
//         const { uid, email, displayName, photoURL } = firebaseUser;
//         dispatch(addUser({ uid, email, displayName, photoURL }));
//         navigate("/dashboard");
//       } else {
        
//         navigate("/login");
//       }
//     });

//     return () => unsubscribe();
//   }, [dispatch, navigate]);

//   // Optional: show spinner while checking auth
//   return (
//     <div className="flex justify-center items-center h-screen">
//       <span className="loading loading-spinner loading-lg text-primary"></span>
//     </div>
//   );
// };

// export default RootRedirect;


// src/pages/RootRedirect.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../store/authSlice";
import { getProfile } from "../services/authService";
import toast from "react-hot-toast";

const RootRedirect = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const verifyAuth = async () => {
      try {
        const res = await getProfile(); 
        console.log(res)// calls getEmployeeProfile controller
        dispatch(addUser(res)); 
        // Save employee info to Redux
        navigate("/dashboard");
      } catch (error) {
        dispatch(removeUser());
        toast.error("Session expired. Please login again.");
        navigate("/login");
      } finally {
        setCheckingAuth(false);
      }
    };

    verifyAuth();
  }, [dispatch, navigate]);

  if (checkingAuth) {
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return null; // Won’t be reached — redirect happens above
};

export default RootRedirect;

