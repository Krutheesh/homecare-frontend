import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout as logoutService } from "../services/authService";
import { removeUser } from "../store/authSlice";
import toast from "react-hot-toast";

const useLogout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutService();
      dispatch(removeUser());
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Logout failed. Please try again.");
    }
  };

  return {handleLogout};
};

export default useLogout;
