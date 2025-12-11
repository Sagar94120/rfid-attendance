import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [view, setView] = useState("login");
  const [userRole, setUserRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch data from our local Node server
  const fetchData = async () => {
    setLoading(true);
    try {
      // Because of vite.config.js, this forwards to localhost:3000
      const res = await fetch("/api/data");
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setData(json);
    } catch (err) {
      alert("Error: Ensure 'node server.js' is running in a second terminal!");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    if (username.toLowerCase() === "admin" && password === "admin") {
      setUserRole("admin");
      setView("dashboard");
      fetchData();
    } else if (username.trim() !== "") {
      setUserRole("user");
      setView("dashboard");
      fetchData();
    } else {
      alert("Please enter a username");
    }
  };

  // Filter Data
  const displayData =
    userRole === "admin"
      ? data
      : data.filter((row) => {
          // Match user input name with CSV 'Name' column (case insensitive)
          const rowName = row.Name || row.name || "";
          return rowName.toLowerCase().includes(username.toLowerCase());
        });

  return (
    <div className="container">
      {view === "login" ? (
        <div className="card">
          <h1>RFID Login</h1>
          <input
            placeholder="Username (e.g. Ayush or admin)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password (admin for admin)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Login</button>
        </div>
      ) : (
        <div className="dashboard">
          <div className="header">
            <h2>
              {userRole === "admin" ? "Admin Panel" : `Welcome, ${username}`}
            </h2>
            <button className="logout" onClick={() => setView("login")}>
              Logout
            </button>
          </div>

          {loading ? (
            <p>Loading Data...</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Date</th>
                  <th>Time In</th>
                  <th>Time Out</th>
                </tr>
              </thead>
              <tbody>
                {displayData.length > 0 ? (
                  displayData.map((row, i) => (
                    <tr key={i}>
                      {/* Ensure these match your Google Sheet Headers exactly */}
                      <td>{row.Name || row.name}</td>
                      <td>{row.Date || row.date}</td>
                      <td>{row["Time In"] || row.Time_In}</td>
                      <td>{row["Time Out"] || row.Time_Out}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4">No records found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
