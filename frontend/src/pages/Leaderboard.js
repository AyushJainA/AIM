import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Leaderboard() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:4000/leaderboard");
        setData(Array.isArray(res.data) ? res.data.slice(0, 10) : []);
      } catch (err) {
        console.error("Failed to fetch leaderboard:", err);
      }
    };
    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h2>Leaderboard (Top 10)</h2>
      <table border="1" cellPadding="8" width="100%" style={{ marginTop: "15px" }}>
        <thead>
          <tr>
            <th>Username</th>
            <th>Score</th>
            <th>Time Submitted</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td>{row.username}</td>
              <td>{row.score}</td>
              <td>{row.created_at}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
