import React, { useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:4000";

export default function Submit() {
  const [username, setUsername] = useState("");
  const [businessLogic, setBusinessLogic] = useState("");
  const [fields, setFields] = useState("{}");
  const [response, setResponse] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [loadingFile, setLoadingFile] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleFileUpload = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith(".json")) {
      alert("Please upload a .json file");
      return;
    }
    setLoadingFile(true);
    setFileName(file.name);
    try {
      const text = await file.text();
      setFields(text);
    } catch (err) {
      console.error("Failed to read file:", err);
      alert("Failed to read file");
    } finally {
      setLoadingFile(false);
    }
  };

  const clearUploadedFile = () => {
    setFileName(null);
    setFields("{}");
  };

  const handleSubmit = async () => {
    let parsed;
    try {
      parsed = JSON.parse(fields);
    } catch (err) {
      alert("Invalid JSON in Field Data");
      return;
    }

    setSubmitting(true);
    setResponse(null);

    try {
      const res = await axios.post(`${API_URL}/evaluate`, {
        username,
        businessLogic,
        fieldData: parsed,
      });
      setResponse(res.data);
    } catch (err) {
      console.error("Submit failed:", err);
      const msg = err.response?.data?.error || err.message || "Submission failed";
      alert(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "700px", margin: "auto" }}>
      <h2>Submit Business Logic</h2>

      <label><b>Username:</b></label>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={{ width: "100%", marginBottom: "10px", padding: "6px" }}
      />

      <label><b>Business Logic Description:</b></label>
      <textarea
        value={businessLogic}
        onChange={(e) => setBusinessLogic(e.target.value)}
        style={{ width: "100%", height: "100px", marginBottom: "10px", padding: "6px" }}
      />

      <div style={{ marginTop: 8, marginBottom: 8 }}>
        <label><b>Field Data (JSON):</b></label>
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
          <input
            type="file"
            accept=".json,application/json"
            onChange={handleFileUpload}
            id="field-json-file"
          />
          {loadingFile && <span>Loading file...</span>}
          {fileName && (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <small style={{ color: "#555" }}>{fileName}</small>
              <button onClick={clearUploadedFile} style={{ padding: "6px 10px" }}>
                Clear
              </button>
            </div>
          )}
        </div>

        <textarea
          value={fields}
          onChange={(e) => setFields(e.target.value)}
          style={{ width: "100%", height: "120px", marginBottom: "10px", padding: "6px", fontFamily: "monospace", fontSize: 13 }}
        />
        <div style={{ marginBottom: 10 }}>
          <small style={{ color: "#666" }}>
            You can either upload a .json file or paste/edit JSON directly above.
          </small>
        </div>
      </div>

      <button onClick={handleSubmit} style={{ padding: "10px 20px" }} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit"}
      </button>

      {response && (
        <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "15px" }}>
          <p><b>Score:</b> {response.score}</p>
          <p><b>Feedback:</b> {response.feedback}</p>
        </div>
      )}
    </div>
  );
}
