import React, { useState, useEffect } from "react";
import {
  Search,
  BarChart3,
  RefreshCw,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from "recharts";

import { fetchRoster, fetchRosterExplanation } from "./api";

function App() {
  const [roster, setRoster] = useState([]);
  const [explanation, setExplanation] = useState("");
  const [language, setLanguage] = useState("English");
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchRosterData = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/roster");
        const data = await res.json();
        setRoster(data.roster || []);
      } catch (err) {
        console.error("Error fetching roster:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchRosterData();
  }, []);

  const handleTranslate = async () => {
    setIsGenerating(true);
    try {
      const data = await fetchRosterExplanation(language);
      setExplanation(data.explanation);
    } catch (err) {
      console.error("Error generating explanation:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const filteredRoster = roster.length > 1
    ? roster.slice(1).filter((row) =>
        row.some((cell) =>
          cell.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    : [];

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(to bottom right, #f8fafc, #e0f2fe, #e0e7ff)",
        }}
      >
        <p style={{ fontSize: 18, color: "#64748b" }}>
          Loading roster data...
        </p>
      </div>
    );
  }

  // Analytics Data
  const departmentData = Object.entries(
    roster.slice(1).reduce((acc, row) => {
      const dept = row[2];
      acc[dept] = (acc[dept] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, count]) => ({ name, count }));

  const ageData = roster.slice(1).map((row) => ({ name: row[0], value: parseInt(row[1]) }));

  const hiringData = Object.entries(
    roster.slice(1).reduce((acc, row) => {
      const year = new Date(row[4]).getFullYear();
      acc[year] = (acc[year] || 0) + 1;
      return acc;
    }, {})
  ).map(([year, hires]) => ({ year, hires }));

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom right, #f8fafc, #e0f2fe, #e0e7ff)" }}>
      {/* Header */}
      <div style={{
        backgroundColor: "rgba(255,255,255,0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.2)",
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ background: "linear-gradient(to right, #3b82f6, #6366f1)", padding: 8, borderRadius: 16 }}>
                <BarChart3 style={{ color: "white", width: 32, height: 32 }} />
              </div>
              <div>
                <h1 style={{
                  fontSize: 24,
                  fontWeight: "bold",
                  background: "linear-gradient(to right, #1e293b, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}>Roster Intelligence</h1>
                <p style={{ fontSize: 12, color: "#64748b" }}>Advanced workforce analytics platform</p>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                backgroundColor: "#d1fae5",
                color: "#065f46",
                padding: "4px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: "500",
              }}>
                {roster.length > 1 ? roster.length - 1 : 0} Employees
              </div>
              <button onClick={() => window.location.reload()} style={{ padding: 8, borderRadius: 8 }}>
                <RefreshCw style={{ color: "#64748b", width: 20, height: 20 }} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 24 }}>
        {/* Search */}
        <div style={{ marginBottom: 24, display: "flex", gap: 12 }}>
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ flex: 1, padding: 12, borderRadius: 12, border: "1px solid #cbd5e1" }}
          />
          <Search style={{ color: "#64748b", width: 24, height: 24 }} />
        </div>

        {/* Roster Table */}
        {roster.length > 0 ? (
          <div style={{ overflowX: "auto", backgroundColor: "white", borderRadius: 16, border: "1px solid #e2e8f0" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {roster[0].map((header, i) => (
                    <th key={i} style={{
                      textAlign: "left",
                      padding: 12,
                      background: "#f1f5f9",
                      color: "#475569",
                      fontWeight: "600",
                    }}>{header}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRoster.map((row, i) => (
                  <tr key={i} style={{ borderTop: "1px solid #e2e8f0" }}>
                    {row.map((cell, j) => (
                      <td key={j} style={{ padding: 12, color: "#1e293b" }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <p style={{ color: "#64748b" }}>No data found in sheet</p>}

        {/* Insights */}
        <div style={{ marginTop: 32 }}>
          <button
            onClick={handleTranslate}
            disabled={isGenerating}
            style={{
              padding: "12px 20px",
              borderRadius: 12,
              background: "#3b82f6",
              color: "white",
              fontWeight: "600",
              border: "none",
              cursor: "pointer",
            }}
          >
            {isGenerating ? "Generating..." : "Generate Insights"}
          </button>

          {explanation && (
            <div style={{
              marginTop: 16,
              background: "white",
              padding: 20,
              borderRadius: 16,
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              color: "#1e293b",
              maxHeight: "400px",
              overflowY: "auto",
              lineHeight: 1.6,
            }}>
              {explanation.split("\n").map((para, idx) => (
                <p key={idx} style={{
                  marginBottom: 12,
                  fontSize: idx === 0 ? 16 : 15,
                  fontWeight: idx === 0 ? 600 : 400,
                  color: idx === 0 ? "#0f172a" : "#334155",
                }}>{para.trim()}</p>
              ))}
            </div>
          )}
        </div>

        {/* Analytics Dashboard */}
        <div style={{ marginTop: 40 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 16, color: "#1e293b" }}>Workforce Analytics</h2>

          {/* Department Count */}
          <div style={{ marginBottom: 32, background: "white", padding: 20, borderRadius: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Employees by Department</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Age Distribution */}
          <div style={{ marginBottom: 32, background: "white", padding: 20, borderRadius: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Age Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ageData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={120}
                  fill="#8884d8"
                  label
                >
                  {ageData.map((_, i) => (
                    <Cell key={i} fill={["#3b82f6", "#6366f1", "#06b6d4", "#10b981", "#f59e0b"][i % 5]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Hiring Trends */}
          <div style={{ background: "white", padding: 20, borderRadius: 16 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 12 }}>Hiring Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hiringData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="hires" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
