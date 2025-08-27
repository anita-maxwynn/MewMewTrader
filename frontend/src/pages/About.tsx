import React, { useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";

const styles = {
  light: {
    container: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "1rem",
    },
    header: {
      backgroundColor: "#f8f9fa",
      borderRadius: "1rem",
      padding: "2rem",
      marginBottom: "2rem",
      boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
      textAlign: "center" as const,
    },
    section: {
      backgroundColor: "white",
      padding: "1.5rem",
      borderRadius: "0.5rem",
      boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      marginBottom: "1.5rem",
    },
    teamGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1.5rem",
      marginTop: "1.5rem",
    },
    teamMember: {
      padding: "1rem",
      backgroundColor: "#f8f9fa",
      borderRadius: "0.5rem",
      textAlign: "center" as const,
    },
  },
  dark: {
    container: {
      maxWidth: "900px",
      margin: "0 auto",
      padding: "1rem",
    },
    header: {
      backgroundColor: "#2d3748",
      borderRadius: "1rem",
      padding: "2rem",
      marginBottom: "2rem",
      boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
      textAlign: "center" as const,
    },
    section: {
      backgroundColor: "#1a202c",
      padding: "1.5rem",
      borderRadius: "0.5rem",
      boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
      marginBottom: "1.5rem",
    },
    teamGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
      gap: "1.5rem",
      marginTop: "1.5rem",
    },
    teamMember: {
      padding: "1rem",
      backgroundColor: "#2d3748",
      borderRadius: "0.5rem",
      textAlign: "center" as const,
    },
  },
};

export default function About() {
  const { theme } = useContext(ThemeContext);
  const currentStyles = styles[theme];

  return (
    <div style={currentStyles.container}>
      <div style={currentStyles.header}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>About MewMewTrader �</h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "700px", margin: "0 auto" }}>
          Revolutionizing the way traders track, analyze, and understand market movements
          with real-time data and powerful analytics.
        </p>
      </div>
      
      <section style={currentStyles.section}>
        <h2 style={{ marginBottom: "1rem" }}>Our Mission</h2>
        <p>
          At MewMewTrader, we believe that market data should be accessible, understandable, 
          and actionable for everyone. Our mission is to provide traders with the tools they 
          need to make informed decisions based on real-time market data and advanced analytics.
        </p>
        <p style={{ marginTop: "1rem" }}>
          We combine cutting-edge technology with a user-friendly interface to deliver a seamless 
          trading experience that empowers both new and experienced traders.
        </p>
      </section>
      
      <section style={currentStyles.section}>
        <h2 style={{ marginBottom: "1rem" }}>What Sets Us Apart</h2>
        <ul style={{ paddingLeft: "1.5rem" }}>
          <li style={{ marginBottom: "0.5rem" }}>
            <strong>Real-time Data:</strong> Direct connection to market feeds for the most up-to-date information
          </li>
          <li style={{ marginBottom: "0.5rem" }}>
            <strong>Advanced Analytics:</strong> Powerful tools to analyze market trends and make predictions
          </li>
          <li style={{ marginBottom: "0.5rem" }}>
            <strong>User-Friendly Interface:</strong> Intuitive design that makes complex data easy to understand
          </li>
          <li style={{ marginBottom: "0.5rem" }}>
            <strong>Customizable Experience:</strong> Personalize your dashboard to focus on the data that matters most to you
          </li>
        </ul>
      </section>
      
      <section style={currentStyles.section}>
        <h2 style={{ marginBottom: "1rem" }}>Our Team</h2>
        <p>Behind MewMewTrader is a dedicated team of finance experts, developers, and data scientists passionate about making trading accessible to everyone.</p>
        
        <div style={currentStyles.teamGrid}>
          <div style={currentStyles.teamMember}>
            <div style={{ fontSize: "2rem" }}>👩‍💻</div>
            <h3>Alex Chen</h3>
            <p>Founder & CEO</p>
          </div>
          
          <div style={currentStyles.teamMember}>
            <div style={{ fontSize: "2rem" }}>👨‍💻</div>
            <h3>Samantha Lee</h3>
            <p>Lead Developer</p>
          </div>
          
          <div style={currentStyles.teamMember}>
            <div style={{ fontSize: "2rem" }}>👩‍🔬</div>
            <h3>Marcus Kim</h3>
            <p>Data Scientist</p>
          </div>
          
          <div style={currentStyles.teamMember}>
            <div style={{ fontSize: "2rem" }}>👨‍🎨</div>
            <h3>Emma Watson</h3>
            <p>UI/UX Designer</p>
          </div>
        </div>
      </section>
    </div>
  );
}
