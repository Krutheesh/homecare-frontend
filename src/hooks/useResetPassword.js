import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { resetPassword } from "../services/resetService";

const useResetPassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleReset = async (token, password, confirmPassword) => {
    setLoading(true);
    try {
      const data = await resetPassword(token, password, confirmPassword);
      toast.success(data.message || "Password reset successful");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  return { handleReset, loading };
};

export default useResetPassword;
