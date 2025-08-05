import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";


import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard"; // example protected route
import { Toaster } from "react-hot-toast";
import RootRedirect from "./components/RootRedirect";
import Layout from "./components/Layout";
import AddCustomer from "./pages/AddCustomer";
import AllEmployees from "./pages/AllEmployees";
import AllCustomers from "./pages/AllCustomers";
import AddEmployee from "./pages/AddEmployee";
import useAuthObserver from "./hooks/useAuthObserver";
import ProtectedRoute from "./components/ProtectedRoute";
import { useSelector } from "react-redux";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AddNewPatientVisit from "./pages/AddNewPatientVisit";
import AddExistingPatientVisit from "./pages/AddExistingPatientVisit";
import AllPatients from "./pages/AllPatients";
import Patients from "./pages/Patients";
const App = () => {
  // Protected Route Component
  useAuthObserver();
  const { authChecked } = useSelector((state) => state.auth);
  console.log("Auth Checked:", authChecked);
  if (!authChecked)
    return (
      <div className="flex justify-center items-center h-screen">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path='/reset-password/:token' element={<ResetPassword/>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="add-customer" element={<AddCustomer />} />
              <Route path="add-new-patient" element={<AddNewPatientVisit />} />
              <Route path="add-existing-patient" element={<AddExistingPatientVisit />} />
              <Route path="all-employees" element={<AllEmployees />} />
              <Route path="all-customers" element={<AllCustomers />} />
              <Route path='add-employee' element={<AddEmployee />} />
              <Route path='all-patients' element={<AllPatients />} />
              <Route path='patients' element={<Patients />} />
              {/* <Route path="*" element={<NotFound />} /> */}
            </Route>
          </Route>
        </Routes>
        <Toaster></Toaster>
      </Router>
    </>
  );
};

export default App;
