import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ThemeContext } from "../theme/ThemeContext";

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();
  
  const isAuthenticated = localStorage.getItem("access") !== null;
  
  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/login");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "1rem 2rem",
      backgroundColor: theme === "dark" ? "#1a1a1a" : "#f8f9fa",
      color: theme === "dark" ? "#fff" : "#333",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      transition: "all 0.3s ease"
    }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <h1 style={{ margin: 0, fontSize: "1.5rem" }}>
          <span role="img" aria-label="cat">🐱</span> MewMewTrader
        </h1>
      </div>
      
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to="/" style={{ 
          color: theme === "dark" ? "#fff" : "#333",
          textDecoration: "none",
          fontWeight: "bold" 
        }}>
          Home
        </Link>
        <Link to="/about" style={{ 
          color: theme === "dark" ? "#fff" : "#333",
          textDecoration: "none",
          fontWeight: "bold" 
        }}>
          About
        </Link>
        {isAuthenticated ? (
          <>
            <Link to="/dashboard" style={{ 
              color: theme === "dark" ? "#fff" : "#333",
              textDecoration: "none",
              fontWeight: "bold" 
            }}>
              Dashboard
            </Link>
            <button 
              onClick={handleLogout}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: theme === "dark" ? "#ff6b6b" : "#dc3545",
                fontWeight: "bold",
                padding: 0,
                fontSize: "1rem"
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ 
              color: theme === "dark" ? "#fff" : "#333",
              textDecoration: "none",
              fontWeight: "bold" 
            }}>
              Login
            </Link>
            <Link to="/register" style={{ 
              color: theme === "dark" ? "#fff" : "#333",
              textDecoration: "none",
              fontWeight: "bold" 
            }}>
              Register
            </Link>
          </>
        )}
        <button 
          onClick={toggleTheme}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: theme === "dark" ? "#ffd43b" : "#6741d9",
            fontWeight: "bold",
            padding: 0,
            fontSize: "1rem"
          }}
        >
          {theme === "dark" ? "🌞" : "🌙"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
