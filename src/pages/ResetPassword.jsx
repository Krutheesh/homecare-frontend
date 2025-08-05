
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ShipWheelIcon } from "lucide-react";
import useResetPassword from "../hooks/useResetPassword";

const ResetPassword = () => {
  const { token } = useParams();
  const { handleReset, loading } = useResetPassword();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  

  const onSubmit = async (e) => {
    e.preventDefault();
    await handleReset(token, password, confirm);
    setPassword("");
    setConfirm("");
    
  };

  return (
    <div className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8" data-theme="forest">
      <div className="border-2 border-gray-700 w-full max-w-md bg-base-100 rounded-xl shadow-lg p-6 sm:p-8">
        {/* Logo */}
        <div className="mb-4 flex items-center justify-center gap-2">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            Homecare
          </span>
        </div>

       
          <form onSubmit={onSubmit}>
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-center">Reset Password</h2>
                <p className="text-sm opacity-70 text-center">
                  Enter your new password below.
                </p>
              </div>

              <div className="form-control space-y-2">
                <label className="label">
                  <span className="label-text">New Password</span>
                </label>
                <input
                  type="password"
                  placeholder="Enter new password"
                  className="input input-bordered w-full"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="form-control space-y-2">
                <label className="label">
                  <span className="label-text">Confirm Password</span>
                </label>
                <input
                  type="password"
                  placeholder="Confirm new password"
                  className="input input-bordered w-full"
                  value={confirm}
                  onChange={(e) => setConfirm(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary w-full" disabled={loading}>
                {loading ? (
                  <>
                    <span className="loading loading-spinner loading-xs"></span>
                    Resetting...
                  </>
                ) : (
                  "Reset Password"
                )}
              </button>

              <div className="text-center mt-4">
                <p className="text-sm">
                  Changed your mind?{" "}
                  <Link to="/" className="text-primary hover:underline">
                    Go back to login
                  </Link>
                </p>
              </div>
            </div>
          </form>
      
      </div>
    </div>
  );
};

export default ResetPassword;
