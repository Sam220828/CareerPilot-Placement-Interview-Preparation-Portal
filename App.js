import React, { useState } from "react";
import Login from "./Login";
import DashboardApp from "./DashboardApp";
import InterviewPage from "./InterviewPage";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // PAGE SWITCH
  const [page, setPage] = useState("dashboard");

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // IF NOT LOGGED IN
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>

      {/* TOP NAVBAR */}
      <div
        style={{
          display: "flex",
          gap: "15px",
          padding: "15px",
          background: "#050805",
          borderBottom: "1px solid #133321"
        }}
      >

        <button
          onClick={() => setPage("dashboard")}
          style={{
            padding: "10px 20px",
            background: "transparent",
            border: "1px solid #00ff88",
            color: "#00ff88",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Dashboard
        </button>

        <button
          onClick={() => setPage("interview")}
          style={{
            padding: "10px 20px",
            background: "transparent",
            border: "1px solid #00ff88",
            color: "#00ff88",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Interview Notes
        </button>

      </div>

      {/* PAGE CONTENT */}
      {page === "dashboard" ? (
        <DashboardApp />
      ) : (
        <InterviewPage />
      )}

    </div>
  );
}

export default App;