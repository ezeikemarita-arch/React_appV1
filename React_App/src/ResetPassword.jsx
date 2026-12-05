  import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Please restart the password reset process.");
      return;
    }

    if (!password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("careerCraftUser")
    );

    if (!savedUser || savedUser.email !== email) {
      setError("Account not found. Please try again.");
      return;
    }

    const updatedUser = {
      ...savedUser,
      password: password,
    };

    localStorage.setItem(
      "careerCraftUser",
      JSON.stringify(updatedUser)
    );

    localStorage.removeItem("careerCraftLoggedIn");
    localStorage.removeItem("careerCraftRememberMe");

    navigate("/login", {
      state: { message: "Password reset successfully. Please log in." },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="bg-white w-full max-w-md p-8 rounded-xl shadow-md">

        <Link
          to="/"
          className="text-sm text-blue-600 hover:underline"
        >
          ← Back to Home
        </Link>

        <h1 className="text-2xl font-bold text-gray-800 mt-6">
          Reset Password
        </h1>

        <p className="text-gray-500 text-sm mt-2 mb-6">
          Create a new password for your account.
        </p>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            New Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
          />

          <label className="block text-sm font-medium text-gray-700 mb-2 mt-5">
            Confirm New Password
          </label>

          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600"
          />

          {error && (
            <p className="text-red-500 text-sm mt-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg mt-6"
          >
            Reset Password
          </button>

        </form>

      </div>
    </div>
  );
}

export default ResetPassword;