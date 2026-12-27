import { useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5000/calculate";

export default function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [op, setOp] = useState("+");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Clear the old answer whenever an input changes
  const update = (setter) => (value) => {
    setter(value);
    setResult(null);
    setError("");
  };

  const calculate = async (e) => {
    e.preventDefault();
    setResult(null);
    setError("");

    if (a.trim() === "" || b.trim() === "") {
      setError("Enter both numbers.");
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a, b, op }),
      });
      const data = await response.json();
      if (response.ok) setResult(data.result);
      else setError(data.error);
    } catch {
      setError("Cannot reach the server. Check that app.py is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="calc" onSubmit={calculate}>
      <h1>Simple calculator</h1>

      <input type="text" inputMode="decimal" placeholder="First number"
        aria-label="First number" value={a} disabled={loading}
        onChange={(e) => update(setA)(e.target.value)} />

      <div className="ops">
        {["+", "-", "*", "/"].map((o) => (
          <button type="button" key={o} disabled={loading}
            className={o === op ? "active" : ""} aria-pressed={o === op}
            onClick={() => update(setOp)(o)}>
            {o}
          </button>
        ))}
      </div>

      <input type="text" inputMode="decimal" placeholder="Second number"
        aria-label="Second number" value={b} disabled={loading}
        onChange={(e) => update(setB)(e.target.value)} />

      <button className="equals" disabled={loading}>
        {loading ? "Calculating..." : "Calculate"}
      </button>

      {result !== null && <p className="result">Result: {result}</p>}
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
