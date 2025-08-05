import { useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // Call your API here, example:
      // await axios.post('/api/reset-password', { email });
      await new Promise((res) => setTimeout(res, 1500)); // Fake delay

      setSubmitted(true);
    } catch (err) {
      setError("Failed to send reset link. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border-2 border-gray-700 w-full max-w-md mx-auto bg-base-100 rounded-xl shadow-lg overflow-hidden p-6 sm:p-8">
        {/* LOGO */}
        <div className="mb-4 flex items-center justify-center gap-2">
          <ShipWheelIcon className="size-9 text-primary" />
          <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
            Homecare
          </span>
        </div>

        {/* ERROR / SUCCESS MESSAGE */}
        {error && <div className="alert alert-error mb-4">{error}</div>}
        {submitted && (
          <div className="alert alert-success mb-4">
            Reset link sent successfully. Please check your inbox.
          </div>
        )}

        <form onSubmit={handleReset}>
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-center">Forgot Password</h2>
              <p className="text-sm opacity-70 text-center">
                Enter your email and we'll send you a link to reset your password.
              </p>
            </div>

            <div className="form-control w-full space-y-2">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                autoComplete="email"
                placeholder="hello@example.com"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? (
                <>
                  <span className="loading loading-spinner loading-xs"></span>
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>

            <div className="text-center mt-4">
              <p className="text-sm">
                Remembered password?{" "}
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

export default ForgotPassword;
