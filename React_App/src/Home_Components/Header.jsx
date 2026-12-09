import {useState} from "react";
import {Link, useNavigate} from 'react-router-dom';  //Allows users to navigate between pages without reloading the entire page

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn =
  localStorage.getItem("careerCraftLoggedIn") === "true";

  const handleLogout = () => {
    localStorage.removeItem("careerCraftLoggedIn");
    localStorage.removeItem("careerCraftRememberMe");

    navigate("/login");
  };


  return (
    <div className="bg-[#0B102B] fixed top-0 left-0 w-full z-50">
      <header className="flex items-center justify-between p-4 bg-gray-900 text-white relative z-50">

        {/* LOGO */}
        <h1 className="text-xl font-bold">
          <span className="text-blue-400">Career</span> Craft
        </h1>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>

        {/* NAVIGATION */}
        <nav className={`${isOpen ? "block" : "hidden"} absolute right-0 top-full bg-gray-900 p-4 rounded-lg md:static md:flex md:flex-1 md:justify-center md:bg-transparent md:p-0`}>

          <ul className="flex flex-col md:flex-row items-center gap-6 text-sm">
            <li><Link to="/" className="hover:text-blue-400">Home</Link></li>
            <li><Link to="/cv-builder" className="hover:text-blue-400">CV Builder</Link></li>
            <li><Link to="/cover-letter-builder" className="hover:text-blue-400">Cover Letter Builder</Link></li>
            <li><Link to="/templates" className="hover:text-blue-400">Templates</Link></li>
          </ul>

          {/* MOBILE LOGIN BUTTONS */}
          <div className="flex flex-col gap-3 mt-6 md:hidden">
            {isLoggedIn ? (
              <button onClick={handleLogout}>Logout</button>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/signup">Get Started</Link>
              </>
            )}
          </div>

        </nav>

        {/* DESKTOP LOGIN BUTTONS */}
        <div className="hidden md:flex items-center gap-4 text-sm">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="border-2 border-blue-600 text-blue-600 font-bold py-2 px-4 rounded hover:bg-blue-600 hover:text-white transition-all"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="border-2 border-blue-600 text-blue-600 font-bold py-2 px-4 rounded hover:bg-blue-600 hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

      </header>

    </div>

  );
}



export default Header;
