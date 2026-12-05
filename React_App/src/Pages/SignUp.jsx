
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const existingUser = JSON.parse(
      localStorage.getItem("careerCraftUser")
    );

    if (existingUser && existingUser.email === formData.email) {
      setError("An account with this email already exists.");
      return;
    }

    const newUser = {
      fullName: formData.fullName,
      email: formData.email,
      password: formData.password,
    };

    localStorage.setItem(
      "careerCraftUser",
      JSON.stringify(newUser)
    );

    navigate("/login", {
      state: { from: location.state?.from },
    });
  };

  return (
    <div className="min-h-screen bg-[#080D2B] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center items-center text-center bg-[#0B102B] text-white px-10 py-16">

          <h1 className="text-3xl lg:text-4xl font-bold mb-5">
            Start Building Your
            <span className="block text-blue-400 mt-2">
              Career Today
            </span>
          </h1>

          <p className="text-gray-300 leading-relaxed max-w-sm">
            Create your account and take the next step
            towards presenting your skills and experience
            professionally.
          </p>

          <div className="mt-10 w-full max-w-sm border border-blue-400/30 rounded-xl p-6 bg-white/5">
            <p className="text-blue-300 font-semibold mb-2">
              Your Career. Your Story.
            </p>

            <p className="text-sm text-gray-300">
              Build professional CVs and cover letters
              with Career Craft.
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12">

          {/* BACK TO HOME */}
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 mb-5 transition-all"
          >
            <span>←</span> Back to Home
          </Link>

          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-[#080D2B] mb-7">
            <span className="text-blue-600">Career</span>Craft
          </Link>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h2>

          <p className="text-gray-500 mb-7">
            Join Career Craft and get started.
          </p>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-5">
              {error}
            </p>
          )}

          {/* SIGN UP FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* FULL NAME */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* SIGN UP BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all"
            >
              Create Account
            </button>

          </form>

          {/* LOGIN LINK */}
          <p className="text-center text-gray-600 mt-7 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-blue-600 font-bold hover:underline"
            >
              Login
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;
