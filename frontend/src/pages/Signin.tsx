import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { ThemeContext } from "../theme/ThemeContext";

export default function Signin() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    // Validate form
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    
    setIsLoading(true);
    
    try {
      await axios.post("http://127.0.0.1:8000/api/register/", { username, email, password });
      navigate("/login", { state: { message: "Registration successful! Please log in." } });
    } catch (err: any) {
      if (err.response && err.response.data) {
        // Format Django REST Framework validation errors
        const errorData = err.response.data;
        const errorMessages = [];
        
        for (const field in errorData) {
          if (Array.isArray(errorData[field])) {
            errorMessages.push(`${field}: ${errorData[field].join(' ')}`);
          }
        }
        
        setError(errorMessages.join('\n') || "Registration failed. Please try again.");
      } else {
        setError("Registration failed. Please try again.");
      }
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
      fontSize: "0.9rem",
      whiteSpace: "pre-line" as const
    },
    loginLink: {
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
      <h2 style={styles.title}>Create an Account</h2>
      
      {error && <div style={styles.errorMessage}>{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="username">Username</label>
          <input
            id="username"
            style={styles.input}
            placeholder="Choose a username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            style={styles.input}
            placeholder="Create a password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={8}
          />
        </div>
        
        <div style={styles.formGroup}>
          <label style={styles.label} htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            type="password"
            style={styles.input}
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        
        <button 
          type="submit" 
          style={styles.button}
          disabled={isLoading}
        >
          {isLoading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>
      
      <div style={styles.loginLink}>
        Already have an account?{" "}
        <Link to="/login" style={styles.link}>
          Log in
        </Link>
      </div>
    </div>
  );
}
