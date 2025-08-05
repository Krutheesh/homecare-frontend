import React from 'react'
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../store/authSlice";
import { auth } from "../firebase/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { BellIcon, LogOutIcon } from "lucide-react";

import { useEffect } from 'react';
import { addUser } from '../store/authSlice';


import useLogout from '../hooks/useLogout';
const Navbar = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.user);
  const {handleLogout} = useLogout();
 const navigate = useNavigate();
  const logoutHandler = async () => {
    // try {
    //   await signOut(auth);
    //   dispatch(removeUser());
    //   navigate("/login");
    //   toast.success("Logged out successfully");

    // } catch (err) {
    //   toast.error("Logout failed");
    // }


   handleLogout();

  };

    // const { user } = useSelector((state) => state.auth);
  
    // 👉 Sync Firebase auth state to Redux and redirect
    
  return (
    <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center space-x-10 justify-end w-full">

        {/* <div className="flex items-center gap-3 sm:gap-4 ml-auto">
          <Link to="/notifications">
            <button className="btn btn-ghost btn-circle">
              <BellIcon className="h-6 w-6 text-base-content opacity-70" />
            </button>
          </Link>
        </div> */}

       

        <div className="avatar">
          <div className="w-9 rounded-full">
            <img
              src={currentUser?.photoURL || "https://i.pravatar.cc/150?u=default"}
              alt="User Avatar"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

       { currentUser&&<button
  className="btn btn-sm bg-blue-700 text-white hover:bg-error/90 gap-2"
  onClick={logoutHandler}
>
  <LogOutIcon className="h-5 w-5" />
  Logout
</button>}


      </div>
    </div>
  </nav>
  )
}

export default Navbar
