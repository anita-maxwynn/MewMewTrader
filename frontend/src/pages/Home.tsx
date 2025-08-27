import React, { useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";
import { Link } from "react-router-dom";

const styles = {
  light: {
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "2rem",
    },
    hero: {
      backgroundColor: "#f8f9fa",
      borderRadius: "1rem",
      padding: "3rem",
      marginBottom: "2rem",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      textAlign: "center" as const,
    },
    features: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "2rem",
      marginTop: "2rem",
    },
    featureCard: {
      backgroundColor: "white",
      padding: "1.5rem",
      borderRadius: "0.5rem",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      transition: "transform 0.3s ease",
    },
    ctaButton: {
      backgroundColor: "#4361ee",
      color: "white",
      padding: "0.75rem 1.5rem",
      fontSize: "1.1rem",
      borderRadius: "0.5rem",
      border: "none",
      cursor: "pointer",
      fontWeight: "bold" as const,
      display: "inline-block",
      textDecoration: "none",
      transition: "background-color 0.3s ease",
      marginTop: "1rem",
    }
  },
  dark: {
    container: {
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "2rem",
    },
    hero: {
      backgroundColor: "#2d3748",
      borderRadius: "1rem",
      padding: "3rem",
      marginBottom: "2rem",
      boxShadow: "0 4px 6px rgba(0,0,0,0.3)",
      textAlign: "center" as const,
    },
    features: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: "2rem",
      marginTop: "2rem",
    },
    featureCard: {
      backgroundColor: "#1a202c",
      padding: "1.5rem",
      borderRadius: "0.5rem",
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
      transition: "transform 0.3s ease",
    },
    ctaButton: {
      backgroundColor: "#4c6ef5",
      color: "white",
      padding: "0.75rem 1.5rem",
      fontSize: "1.1rem",
      borderRadius: "0.5rem",
      border: "none",
      cursor: "pointer",
      fontWeight: "bold" as const,
      display: "inline-block",
      textDecoration: "none",
      transition: "background-color 0.3s ease",
      marginTop: "1rem",
    }
  }
};

export default function Home() {
  const { theme } = useContext(ThemeContext);
  const currentStyles = styles[theme];
  const isAuthenticated = localStorage.getItem("access") !== null;
  
  return (
    <div style={currentStyles.container}>
      <section style={currentStyles.hero}>
        <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>� Welcome to MewMewTrader �</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "800px", margin: "0 auto 2rem" }}>
          The most reliable platform for tracking stocks, cryptocurrencies, and market trends in real-time.
          Get detailed analysis, beautiful visualizations, and make informed decisions with our powerful tools.
        </p>
        
        {!isAuthenticated && (
          <div>
            <Link to="/login" style={currentStyles.ctaButton}>
              Log in to Dashboard
            </Link>
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", color: theme === "dark" ? "#a0aec0" : "#6c757d" }}>
              Don't have an account? <Link to="/register" style={{ color: theme === "dark" ? "#63b3ed" : "#3182ce" }}>Register now</Link>
            </p>
          </div>
        )}
        
        {isAuthenticated && (
          <Link to="/dashboard" style={currentStyles.ctaButton}>
            Go to Dashboard
          </Link>
        )}
      </section>
      
      <section style={currentStyles.features}>
        <div style={currentStyles.featureCard}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>📊 Real-Time Data</h2>
          <p>
            Get real-time stock and cryptocurrency prices with automatic updates. 
            Never miss an important market movement again.
          </p>
        </div>
        
        <div style={currentStyles.featureCard}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>📈 Advanced Analysis</h2>
          <p>
            View historical trends, statistical analysis, and predictive indicators to
            make data-driven trading decisions.
          </p>
        </div>
        
        <div style={currentStyles.featureCard}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>🔍 Market Insights</h2>
          <p>
            Access in-depth market insights, news impacts, and expert analysis to stay ahead
            of market trends.
          </p>
        </div>
      </section>
    </div>
  );
}
