export const getFriendlyFirebaseError = (error) => {
  if (!error?.code && !error?.message) return "An unknown error occurred.";

  const code = error.code || error.message;

  if (code.includes("auth/invalid-email")) return "The email address is invalid.";
  if (code.includes("auth/user-not-found")) return "No user found with this email.";
  if (code.includes("auth/wrong-password")) return "Incorrect password. Try again.";
  if (code.includes("auth/too-many-requests")) return "Too many failed attempts. Try again later.";
  if (code.includes("auth/missing-password")) return "Please enter your password.";
  if (code.includes("auth/invalid-credential")) return "Invalid login credentials.";
  if (code.includes("auth/network-request-failed")) return "Network error. Check your connection.";
  if (code.includes("auth/internal-error")) return "Internal server error. Please try again.";

  return "Login failed. Please check your credentials.";
};
