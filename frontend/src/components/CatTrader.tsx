import React, { useState, useEffect, useContext } from "react";
import { ThemeContext } from "../theme/ThemeContext";

interface CatTraderProps {
  interval?: number; // Time in ms between changes
  width?: string;
  height?: string;
  caption?: boolean; // whether to show captions
  mode?: "emoji" | "image"; // select between emoji messages or images
}

// Cat messages (emoji + text)
const messages = [
  { emoji: "😺", text: "Just made a purrfect trade!" },
  { emoji: "😸", text: "BUY BUY BUY... wait, that was the catnip talking" },
  { emoji: "😹", text: "Lost my yarn portfolio, but gained 9 lives!" },
  { emoji: "😺", text: "HODLing my whiskers in this market" },
  { emoji: "🐱", text: "Trading while taking a cat nap" },
  { emoji: "😸", text: "My technical analysis: Meow!" },
  { emoji: "😺", text: "Feline bullish about this trend" },
  { emoji: "😸", text: "Pawsitive returns today!" },
];

// Cat trader images (replace these URLs with your own)
const catImages = [
  "https://placekitten.com/300/300",
  "https://placekitten.com/301/300",
  "https://placekitten.com/302/300",
  "https://placekitten.com/303/300",
];

const captions = [
  "Trading like a pro!",
  "Analyzing the market...",
  "Catching the best stocks!",
  "Meow-nitor your investments",
  "Paw-sitive market trends",
  "Purr-fect trading strategy",
  "Feline fine about these stocks",
  "Clawing my way to profits",
];

const CatTrader: React.FC<CatTraderProps> = ({
  interval = 5000,
  width = "300px",
  height = "300px",
  caption = true,
  mode = "emoji", // default mode
}) => {
  const { theme } = useContext(ThemeContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (mode === "emoji" ? messages.length : catImages.length));
    }, interval);

    return () => clearInterval(timer);
  }, [interval, mode]);

  const containerStyle: React.CSSProperties = {
    width,
    height,
    backgroundColor: theme === "dark" ? "#2d3748" : "#f7fafc",
    borderRadius: "0.5rem",
    overflow: "hidden",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "1rem",
    boxShadow:
      theme === "dark"
        ? "0 4px 6px rgba(0, 0, 0, 0.3)"
        : "0 4px 6px rgba(0, 0, 0, 0.1)",
    transition: "transform 0.2s ease",
    cursor: "pointer",
    position: "relative",
    flexDirection: "column",
  };

  return (
    <div
      style={containerStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-5px)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
      }}
    >
      {mode === "emoji" ? (
        <div style={{ textAlign: "center" }}>
          <p
            style={{
              fontSize: "2.5rem",
              marginBottom: "0.5rem",
              animation: "bounce 1s infinite",
            }}
          >
            {messages[currentIndex].emoji}
          </p>
          <p
            style={{
              color: theme === "dark" ? "#e2e8f0" : "#2d3748",
              fontSize: "1rem",
              fontWeight: "bold",
              opacity: 0.9,
              animation: "fadeIn 0.5s ease",
            }}
          >
            {messages[currentIndex].text}
          </p>
        </div>
      ) : (
        <>
          <img
            src={catImages[currentIndex]}
            alt="Cat Trader"
            style={{
              width: "100%",
              height: height,
              objectFit: "cover",
              borderRadius: "0.375rem",
              transition: "opacity 0.5s ease-in-out",
            }}
          />
          {caption && (
            <p
              style={{
                fontSize: "1rem",
                fontWeight: "bold",
                color: theme === "dark" ? "#e2e8f0" : "#4a5568",
                textAlign: "center",
                marginTop: "0.5rem",
              }}
            >
              {captions[currentIndex % captions.length]}
            </p>
          )}
        </>
      )}

      <style>
        {`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 0.9; }
          }
        `}
      </style>
    </div>
  );
};

export default CatTrader;
