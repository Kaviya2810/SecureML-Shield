import { useState } from "react";
import axios from "axios";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const predict = async () => {
    if (!input.trim()) {
      alert("Please enter the input values.");
      return;
    }

    try {
      const values = input.split(",").map((value) => Number(value.trim()));

      const response = await axios.post(
        "http://127.0.0.1:5000/predict",
        {
          input: values,
        },
        {
          headers: {
            "x-api-key": "SIH2026",
          },
        }
      );

      setResult(response.data.prediction);
    } catch (error) {
      console.error(error);

      if (error.response && error.response.status === 401) {
        alert("Unauthorized Access! Invalid API Key.");
      } else {
        alert("Unable to connect to the backend.");
      }
    }
  };

  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        paddingTop: "60px",
        fontFamily: "Arial",
      }}
    >
      <h1>🔐 Secure ML Shield</h1>

      <h3>Machine Learning Model Security System</h3>

      <p>Protected ML Prediction using API Key Authentication</p>

      <input
        type="text"
        placeholder="Example: 5.1,3.5,1.4,0.2"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "320px",
          padding: "10px",
          fontSize: "16px",
          borderRadius: "5px",
        }}
      />

      <br />
      <br />

      <button
        onClick={predict}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Predict
      </button>

      <br />
      <br />

      <h2>Result: {result}</h2>

      {result !== "" && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          ✅ Prediction completed successfully.
        </p>
      )}
    </div>
  );
}

export default App;