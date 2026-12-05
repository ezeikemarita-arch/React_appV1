
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });


  const [error, setError] = useState("");

  const navigate = useNavigate();
  const location = useLocation();
  console.log("Redirect destination:", location.state?.from);
  const successMessage = location.state?.message;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    const savedUser = JSON.parse(localStorage.getItem("careerCraftUser"));

    if (
      !savedUser ||
      savedUser.email !== formData.email ||
      savedUser.password !== formData.password
    ) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("careerCraftLoggedIn", "true");

    if (rememberMe) {
      localStorage.setItem("careerCraftRememberMe", "true");
    } else {
      localStorage.removeItem("careerCraftRememberMe");
    }

    navigate(location.state?.from || "/");
  };

  return (
    <div className="min-h-screen bg-[#080D2B] flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center items-center text-center bg-[#0B102B] text-white px-10 py-16">

          <h1 className="text-3xl lg:text-4xl font-bold mb-5">
            Welcome Back to
            <span className="block text-blue-400 mt-2">
              Career Craft
            </span>
          </h1>

          <p className="text-gray-300 leading-relaxed max-w-sm">
            Your next career opportunity starts here.
            Sign in to continue creating professional CVs
            and cover letters that stand out.
          </p>

          <div className="mt-10 w-full max-w-sm border border-blue-400/30 rounded-xl p-6 bg-white/5">
            <p className="text-blue-300 font-semibold mb-2">
              Build. Improve. Succeed.
            </p>

            <p className="text-sm text-gray-300">
              Create professional career documents
              with Career Craft.
            </p>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12">

          {/* BACK TO HOME */}
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 mb-6 transition-all"
          >
            <span>←</span> Back to Home
          </Link>

          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-[#080D2B] mb-8">
            <span className="text-blue-600">Career</span> Craft
          </Link>

          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back!
          </h2>

          <p className="text-gray-500 mb-8">
            Sign in to your account to continue.
          </p>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="bg-red-100 text-red-600 text-sm p-3 rounded-lg mb-5">
              {error}
            </p>
          )}


          {/* SUCCESS MESSAGE */}
          {successMessage && (
            <p className="bg-green-100 text-green-600 text-sm p-3 rounded-lg mb-5">
              {successMessage}
            </p>
          )}


          {/* LOGIN FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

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
                  placeholder="Enter your password"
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

            {/* REMEMBER ME AND FORGOT PASSWORD */}
            <div className="flex flex-wrap justify-between items-center gap-3 text-sm">

              <label className="flex items-center gap-2 text-gray-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="accent-blue-600"
                />
                Remember me
              </label>

              <Link
                to="/forgot-password"
                className="text-blue-600 font-semibold hover:underline"
              >
                Forgot Password?
              </Link>

            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all"
            >
              Login
            </button>

          </form>

          {/* SIGN UP LINK */}
          <p className="text-center text-gray-600 mt-8 text-sm">
            Don't have an account?{" "}
            <Link
              to="/signup"
              state={{ from: location.state?.from }}
              className="text-blue-600 font-bold hover:underline"
            >
              Sign Up
            </Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
