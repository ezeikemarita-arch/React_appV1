import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    const savedUser = JSON.parse(
      localStorage.getItem("careerCraftUser")
    );

    if (!savedUser || savedUser.email !== email) {
      setError("No account found with this email address.");
      return;
    }

    navigate("/reset-password", {
      state: { email },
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
          Forgot Password?
        </h1>

        <p className="text-gray-500 text-sm mt-2 mb-6">
          Enter the email address associated with your account.
        </p>

        <form onSubmit={handleSubmit}>

          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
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
            Continue
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Remember your password?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;