import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../AuthContext";

// Navigation bar component with dynamic login/logout links
export default function Nav() {
  // Get the current user's email from the auth context (null if not logged in)
  const { userEmail } = useAuth();

  return (
    <nav>
      <ul>
        {/* Link to Home page */}
        <li>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link-active" : "a")}
          >
            Home
          </NavLink>
        </li>
        {/* Link to Movies page */}
        <li>
          <NavLink
            to="/movies"
            className={({ isActive }) => (isActive ? "nav-link-active" : "a")}
          >
            Movies
          </NavLink>
        </li>
        {/* Conditionally render login or logout based on auth state */}
        {userEmail ? (
          <>
            <li>
              <NavLink
                to="/loginout"
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : "a"
                }
              >
                Logout
              </NavLink>
            </li>
            {/* Display current user's email */}
            <li>
              <p className="nav-user-email">{userEmail}</p>{" "}
            </li>
          </>
        ) : (
          <>
            {/* If not logged in: show Login link */}
            <li>
              <NavLink
                to="/loginout"
                className={({ isActive }) =>
                  isActive ? "nav-link-active" : "a"
                }
              >
                Login
              </NavLink>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}
