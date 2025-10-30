import React from "react";
import "./../styles/Calculator.css";

export default function Button({ value, onClick }) {
  return (
    <button className="calc-btn" onClick={onClick}>
      {value}
    </button>
  );
}
