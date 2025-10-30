import React, { useState, useEffect } from "react";
import "./../styles/Calculator.css";
import Button from "./Button";

export default function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [history, setHistory] = useState([]);

  // load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("calc-history");
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  // save to localStorage
  useEffect(() => {
    localStorage.setItem("calc-history", JSON.stringify(history));
  }, [history]);

  const operators = ["+", "-", "*", "/"];

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
      setResult("");
      return;
    }

    if (value === "DEL") {
      setInput((prev) => prev.slice(0, -1));
      return;
    }

    if (value === "=") {
      try {
        const res = eval(input);
        setResult(res);
        const entry = `${input} = ${res}`;
        setHistory((prev) => [entry, ...prev.slice(0, 9)]);
      } catch {
        setResult("Error");
      }
      return;
    }

    // Prevent multiple operators
    const lastChar = input.slice(-1);
    if (operators.includes(value) && operators.includes(lastChar)) return;

    setInput((prev) => prev + value);
  };

  // Keyboard input
  useEffect(() => {
    const handleKey = (e) => {
      const key = e.key;
      if ((/[0-9]/.test(key)) || key === "." || operators.includes(key)) {
        handleClick(key);
      } else if (key === "Enter") {
        handleClick("=");
      } else if (key === "Backspace") {
        handleClick("DEL");
      } else if (key.toLowerCase() === "c") {
        handleClick("C");
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const buttons = [
    "C", "DEL", "/", "*",
    "7", "8", "9", "-",
    "4", "5", "6", "+",
    "1", "2", "3", "=",
    "0", "."
  ];

  return (
    <div className="calculator-container">
    <div className="history-section">
  <div className="history-header">
    <h3>History</h3>
    {history.length > 0 && (
      <button className="clear-btn" onClick={() => setHistory([])}>
        Clear
      </button>
    )}
  </div>

  <ul>
    {history.length === 0 ? (
      <li className="empty-history">No calculations yet</li>
    ) : (
      history.map((item, index) => <li key={index}>{item}</li>)
    )}
  </ul>
</div>


      <div className="calc-body">
        <div className="display">
          <div className="expression">{input || "0"}</div>
          <div className="result">{result}</div>
        </div>

        <div className="button-grid">
          {buttons.map((btn, idx) => (
            <Button key={idx} value={btn} onClick={() => handleClick(btn)} />
          ))}
        </div>
      </div>
    </div>
  );
}
