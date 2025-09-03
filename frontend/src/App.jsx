import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [roster, setRoster] = useState([]);
  const [explanation, setExplanation] = useState("");
  const [language, setLanguage] = useState("English");

  useEffect(() => {
    const fetchRoster = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/roster");
        setRoster(res.data.roster);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRoster();
  }, []);

  const handleTranslate = async () => {
    try {
      const response = await axios.post("http://localhost:5000/api/roster/explain", {
        data: roster,
        language: language,
      });
      setExplanation(response.data.explanation);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{
        fontFamily: "Inter, Poppins, Segoe UI, sans-serif",
        padding: "40px",
        maxWidth: "1200px",
        margin: "0 auto",
        background: "linear-gradient(135deg, #eef2f3, #dfe9f3)",
        minHeight: "100vh",
        color: "#2c3e50",
      }}
    >
      {/* Title */}
      <h1
        style={{
          textAlign: "center",
          marginBottom: "40px",
          fontSize: "2.8rem",
          fontWeight: "800",
          background: "linear-gradient(90deg, #2c3e50, #3498db)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          letterSpacing: "1px",
        }}
      >
        📊 Roster Intelligence Dashboard
      </h1>

      {/* Table Container */}
      <div
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(12px)",
          padding: "25px",
          borderRadius: "18px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.15)",
          marginBottom: "40px",
          overflowX: "auto",
          transition: "transform 0.3s ease",
        }}
        onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-4px)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        <table
          style={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0",
            textAlign: "center",
            fontSize: "1rem",
          }}
        >
          <thead>
            {roster.length > 0 && (
              <tr
                style={{
                  background: "linear-gradient(90deg, #2c3e50, #3498db)",
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                {roster[0].map((header, i) => (
                  <th
                    key={i}
                    style={{
                      padding: "16px",
                      border: "none",
                      fontSize: "1.05rem",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            )}
          </thead>
          <tbody>
            {roster.slice(1).map((row, i) => (
              <tr
                key={i}
                style={{
                  background: i % 2 === 0 ? "rgba(255,255,255,0.9)" : "rgba(245,247,250,0.9)",
                  transition: "background 0.3s, transform 0.2s",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = "#eaf4ff";
                  e.currentTarget.style.transform = "scale(1.01)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background =
                    i % 2 === 0 ? "rgba(255,255,255,0.9)" : "rgba(245,247,250,0.9)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                {row.map((cell, j) => (
                  <td
                    key={j}
                    style={{
                      padding: "14px",
                      borderBottom: "1px solid #e0e0e0",
                      fontSize: "0.95rem",
                      color: "#333",
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Language Selector */}
      <div
        style={{
          marginBottom: "30px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
          justifyContent: "center",
        }}
      >
        <label style={{ fontWeight: "600", fontSize: "1.2rem", color: "#2c3e50" }}>
          🌐 Language:
        </label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            padding: "12px 18px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            fontSize: "1.05rem",
            cursor: "pointer",
            background: "#fff",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.currentTarget.style.border = "1px solid #3498db")}
          onMouseOut={(e) => (e.currentTarget.style.border = "1px solid #ccc")}
        >
          <option>English</option>
          <option>Japanese</option>
          <option>Hindi</option>
          <option>Spanish</option>
          <option>French</option>
          <option>German</option>
          <option>Chinese</option>
          <option>Korean</option>
        </select>
      </div>

      {/* Generate Button */}
      <div style={{ textAlign: "center" }}>
        <button
          onClick={handleTranslate}
          style={{
            marginTop: "10px",
            padding: "16px 32px",
            fontSize: "1.1rem",
            fontWeight: "700",
            background: "linear-gradient(135deg, #2c3e50, #3498db)",
            color: "#fff",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            boxShadow: "0 6px 16px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => (e.target.style.boxShadow = "0 10px 20px rgba(52,152,219,0.4)")}
          onMouseOut={(e) => (e.target.style.boxShadow = "0 6px 16px rgba(0,0,0,0.2)")}
          onMouseDown={(e) => (e.target.style.transform = "scale(0.96)")}
          onMouseUp={(e) => (e.target.style.transform = "scale(1)")}
        >
          🚀 Generate Insight
        </button>
      </div>

      {/* Explanation Card */}
      {explanation && (
        <div
          style={{
            marginTop: "40px",
            padding: "30px",
            borderRadius: "16px",
            background: "linear-gradient(145deg, #ffffff, #f3f3f3)",
            boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
            transition: "transform 0.3s",
          }}
          onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h3
            style={{
              marginBottom: "20px",
              color: "#2c3e50",
              fontWeight: "800",
              fontSize: "1.4rem",
              borderBottom: "2px solid #3498db",
              paddingBottom: "8px",
            }}
          >
            📖 Explanation in {language}
          </h3>
          <p
            style={{
              fontSize: "1.05rem",
              lineHeight: "1.7",
              color: "#444",
              whiteSpace: "pre-wrap",
            }}
          >
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
