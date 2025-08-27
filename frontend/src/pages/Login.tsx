import axios from "axios";
import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ThemeContext } from "../theme/ThemeContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", { username, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const styles = {
    container: {
      maxWidth: "400px",
      margin: "0 auto",
      padding: "2rem",
      backgroundColor: theme === "dark" ? "#2d3748" : "white",
      borderRadius: "0.5rem",
      boxShadow: theme === "dark" 
        ? "0 4px 6px rgba(0, 0, 0, 0.3)" 
        : "0 4px 6px rgba(0, 0, 0, 0.1)"
    },
    title: {
      textAlign: "center" as const,
      marginBottom: "2rem",
      fontSize: "1.75rem"
    },
    formGroup: {
      marginBottom: "1.5rem"
    },
    label: {
      display: "block",
      marginBottom: "0.5rem",
      fontSize: "0.9rem",
      fontWeight: "bold" as const
    },
    input: {
      width: "100%",
      padding: "0.75rem",
      borderRadius: "0.375rem",
      border: theme === "dark" ? "1px solid #4a5568" : "1px solid #e2e8f0",
      backgroundColor: theme === "dark" ? "#1a202c" : "#ffffff",
      color: theme === "dark" ? "#ffffff" : "#000000",
      fontSize: "1rem"
    },
    button: {
      width: "100%",
      padding: "0.75rem",
      backgroundColor: "#4361ee",
      color: "white",
      border: "none",
      borderRadius: "0.375rem",
      fontSize: "1rem",
      fontWeight: "bold" as const,
      cursor: "pointer",
      opacity: isLoading ? 0.7 : 1
    },
    errorMessage: {
      color: "#e53e3e",
      marginBottom: "1rem",
      fontSize: "0.9rem"
    },
    registerLink: {
      marginTop: "1.5rem",
      textAlign: "center" as const,
      fontSize: "0.9rem"
    },
    link: {
      color: theme === "dark" ? "#63b3ed" : "#3182ce",
      textDecoration: "none"
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Login to MewMewTrader</h2>
      
      {error && <div style={styles.errorMessage}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="username">Username</label>
          <input
            id="username"
            style={styles.input}
            placeholder="Enter your username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit" 
          style={styles.button}
          disabled={isLoading}
        >
          {isLoading ? "Logging in..." : "Log In"}
        </button>
      </form>
      
      <div style={styles.registerLink}>
        Don't have an account?{" "}
        <Link to="/register" style={styles.link}>
          Sign up
        </Link>
      </div>
    </div>
  );
}
