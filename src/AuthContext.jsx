import { createContext, useState, useContext } from "react";

// Base URL for the backend API
const API = "http://4.237.58.241:3000";

// Create AuthContext to share auth state/functions across the app
const AuthContext = createContext();

// Custom hook for easy access to auth context in components
export const useAuth = () => useContext(AuthContext);

// AuthProvider component wraps the app and provides auth-related state and actions
export const AuthProvider = ({ children }) => {
  // Auth state, initially retrieved from localStorage
  const [userEmail, setUserEmail] = useState(localStorage.getItem("email"));
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [refreshToken, setRefreshToken] = useState(
    localStorage.getItem("refreshToken")
  );
  const [message, setMessage] = useState(""); // Used to display feedback to users

  // Register new user
  const register = (email, password) => {
    fetch(`${API}/user/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          // Server returned error
          const error = new Error(data.message || "Registration failed.");
          error.status = res.status;
          throw error;
        }

        return data;
      })
      .then((data) => {
        console.log("Response data:", data);
        setMessage("Registration successful! You can now log in.");
      })
      .catch((error) => {
        // Handle missing fields or general server errors
        if (error.status === 400) {
          setMessage("Both email and password are required.");
        } else {
          setMessage(error.message);
        }
      });
  };

  // Log in existing user
  const login = (email, password) => {
    fetch(`${API}/user/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          // Login failed
          const error = new Error(data.message || "Login failed.");
          error.status = res.status;
          throw error;
        }

        return data;
      })
      .then((data) => {
        // Save login state in memory and localStorage
        setUserEmail(email);
        setToken(data.bearerToken.token);
        setRefreshToken(data.refreshToken.token);

        localStorage.setItem("email", email);
        localStorage.setItem("token", data.bearerToken.token);
        localStorage.setItem("refreshToken", data.refreshToken.token);

        setMessage("Login successful!");

        console.log(
          `Successful login!\nBearer Token: ${localStorage.getItem(
            "token"
          )}\nRefresh Token: ${localStorage.getItem("refreshToken")}`
        );
      })
      .catch((error) => {
        // Handle validation or general login errors
        if (error.status === 400) {
          setMessage("Both email and password are required.");
        } else {
          setMessage(error.message);
        }
      });
  };

  // Log out user and clear stored auth tokens
  const logout = () => {
    // Send logout request to server
    fetch(`${API}/user/logout`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken }),
    })
      .catch((error) => {
        // Log error, but still proceed to clear state
        console.error("Logout request failed:", error);
      })
      .finally(() => {
        // Clear auth data whether or not server request succeeds
        setUserEmail(null);
        setToken(null);
        setRefreshToken(null);

        localStorage.removeItem("email");
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");

        setMessage("You have been logged out.");

        console.log(
          `Successful logout!\nBearer Token: ${localStorage.getItem(
            "token"
          )}\nRefresh Token: ${localStorage.getItem("refreshToken")}`
        );
      });
  };

  // Refresh access token using stored refresh token
  const refreshAuthToken = async () => {
    if (!refreshToken) {
      setMessage("No refresh token found. Please log in again.");
      logout();
      return;
    }

    try {
      const res = await fetch(`${API}/user/refresh`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      });

      const data = await res.json();

      if (!res.ok) {
        const error = new Error(data.message || "Failed to refresh token.");
        error.status = res.status;
        throw error;
      }

      // Update stored tokens
      setToken(data.bearerToken.token);
      setRefreshToken(data.refreshToken.token);

      localStorage.setItem("token", data.bearerToken.token);
      localStorage.setItem("refreshToken", data.refreshToken.token);

      console.log(
        `Access token refreshed!\nNew Bearer Token: ${localStorage.getItem(
          "token"
        )}\nNew Refresh Token: ${localStorage.getItem("refreshToken")}`
      );
    } catch (error) {
      // Token expired or invalid
      console.log(error.message);
      if (error.status === 401) {
        setMessage("Session expired. Please log in again.");
        logout();
      } else {
        setMessage(error.message);
      }
    }
  };

  // Provide all auth state and functions to consuming components
  return (
    <AuthContext.Provider
      value={{
        message,
        userEmail,
        token,
        setMessage,
        register,
        login,
        logout,
        refreshAuthToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
