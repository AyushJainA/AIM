import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Submit from "./pages/Submit";
import Leaderboard from "./pages/Leaderboard";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "10px", background: "#eee", marginBottom: "20px" }}>
        <Link to="/forms" style={{ marginRight: "15px" }}>
          Forms
        </Link>
        <Link to="/leaderboard">
          Leaderboard
        </Link>
      </nav>

      <Routes>
        <Route path="/forms" element={<Submit />} />
        <Route path="/leaderboard" element={<Leaderboard />} />
        <Route path="*" element={<Submit />} /> {/* default redirect */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
