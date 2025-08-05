import { useState } from "react";
import { forgotPassword } from "../services/authService";

const useForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await forgotPassword(email);
      setSubmitted(true);
    } catch (err) {
      setError(
        err?.response?.data?.message || "Failed to send reset link. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    email,
    setEmail,
    submitted,
    error,
    loading,
    handleReset,
  };
};

export default useForgotPassword;
