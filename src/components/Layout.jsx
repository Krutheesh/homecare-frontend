// src/pages/dashboard/DashboardLayout.jsx
import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useDispatch } from "react-redux";
import { onAuthStateChanged } from "firebase/auth";
import { addUser } from "../store/authSlice";
import { auth } from "../firebase/firebase";
import { useSelector } from "react-redux";
const Layout = () => {
 const {user} = useSelector((state) => state.auth);
 const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <div className="flex">
        
       <Sidebar />
    
        <div className="flex-1 flex flex-col">
          <Navbar />
          

          <main className="flex-1 overflow-y-auto"> <Outlet/></main>
        </div>
      </div>
    </div>
  );
};

export default Layout;
