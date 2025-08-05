// import { useEffect } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "../firebase/firebase"; // your Firebase config
// import { useDispatch } from "react-redux";
// import { addUser, removeUser } from "../store/authSlice";

// const useAuthObserver = () => {
//   const dispatch = useDispatch();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       if (user) {
//         const simplifiedUser = {
//           uid: user.uid,
//           email: user.email,
//           displayName: user.displayName,
//         };
//         dispatch(addUser(simplifiedUser));
//       } else {
//         dispatch(removeUser());
//       }
//     });

//     return () => unsubscribe(); // Cleanup on unmount
//   }, [dispatch]);
// };

// export default useAuthObserver;


import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, removeUser } from "../store/authSlice";
import { getProfile } from "../services/authService";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";  
const useAuthObserver = () => {
  const dispatch = useDispatch();
 const {user} = useSelector((state) => state.auth);
  useEffect(() => {
    const checkAuth = async () => {
      console.log("Checking auth observer for user:", user);
      try {
        const employee = await getProfile();
        console.log("Employee profile:", employee);
        dispatch(addUser(employee));
      } catch (error) {
        dispatch(removeUser());
        if (error?.response?.status !== 401) {
         console.error("Error fetching profile:", error);
        }
      }
    };

    checkAuth();
  }, [dispatch]);
};

export default useAuthObserver;

