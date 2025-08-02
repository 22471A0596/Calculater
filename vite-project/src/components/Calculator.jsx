import React, { useState } from "react";
import "./Calculator.css"; // optional separate styles

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (val) => setInput((prev) => prev + val);
  const clear = () => setInput("");
  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="calculator">
      <input value={input} readOnly />
      <div className="buttons">
        {"123+456-789*0./".split("").map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}
        <button onClick={clear}>C</button>
        <button onClick={calculate}>=</button>
      </div>
    </div>
  );
};

export default Calculator;