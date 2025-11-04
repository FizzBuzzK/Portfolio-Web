import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";


/**
 * 
 * @param {*} param0 
 * @returns 
 */
const NavBar = ({ isAuthenticated, username, setIsAuthenticated, setUsername }) => {

  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  //====================================================
  function logout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    setIsAuthenticated(false);
    setUsername(null);
    navigate("/");
    setIsOpen(false);
  }

  //====================================================
  // Simple active link style
  const activeStyle = "text-[#B6862C] font-semibold";
  const normalStyle = "text-[#081E3F] hover:text-[#B6862C]";

  //====================================================
  return (
    <div className="flex justify-between items-center px-5 py-5 bg-white border-b border-gray-200">
      {/* Logo */}
      <Link to="/" className="text-2xl font-semibold text-[#081E3F]">
        FizzBuzzK Lab
      </Link>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-6 font-medium">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
          >
            Home
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
          >
            About
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/work"
            className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
          >
            Work
          </NavLink>
        </li>

        {isAuthenticated ? 
        (
          <>
            <li>
              <NavLink
                to={`/profile/${username}`}
                className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              >
                @{username}
              </NavLink>
            </li>

            <li>
              <button onClick={logout} className="text-[#081E3F] hover:text-[#B6862C]">
                Log out
              </button>
            </li>

            <li>
              <NavLink
                to="/create"
                className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              >
                Post
              </NavLink>
            </li>
          </>
        ) : 
        (
          <>
            <li>
              <NavLink
                to="/signin"
                className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              >
                Log in
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/signup"
                className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              >
                Sign Up
              </NavLink>
            </li>
          </>
        )}
      </ul>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden font-semibold rounded-md px-3 py-1 text-[#081E3F]"
      >
        {isOpen ? "✕ Close" : "☰ Menu"}
      </button>

      {/* Mobile Menu */}
      {isOpen && 
      (
        <ul className="absolute top-16 right-2 flex flex-col gap-4 bg-white border border-gray-200 rounded-md shadow-lg p-4 md:hidden font-medium text-[#3B3C4A]">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              onClick={() => setIsOpen(false)}
            >
              Home
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              onClick={() => setIsOpen(false)}
            >
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/work"
              className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
              onClick={() => setIsOpen(false)}
            >
              Work
            </NavLink>
          </li>

          {isAuthenticated ? 
          (
            <>
              <li>
                <NavLink
                  to={`/profile/${username}`}
                  className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
                  onClick={() => setIsOpen(false)}
                >
                  @{username}
                </NavLink>
              </li>

              <li>
                <button
                  onClick={logout}
                  className="text-[#081E3F] hover:text-[#B6862C]"
                >
                  Log out
                </button>
              </li>

              <li>
                <NavLink
                  to="/create"
                  className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
                  onClick={() => setIsOpen(false)}
                >
                  Post
                </NavLink>
              </li>
            </>
          ) : 
          (
            <>
              <li>
                <NavLink
                  to="/signin"
                  className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
                  onClick={() => setIsOpen(false)}
                >
                  Log in
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/signup"
                  className={({ isActive }) => (isActive ? activeStyle : normalStyle)}
                  onClick={() => setIsOpen(false)}
                >
                  Sign Up
                </NavLink>
              </li>
            </>
          )}
        </ul>
      )}
    </div>
  );
};

export default NavBar;
