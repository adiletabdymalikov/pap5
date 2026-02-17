import { useState } from "react";


const Calculator = () => {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [result, setResult] = useState("");

  function calculate() {
    const P = parseFloat(amount);
    const R = parseFloat(rate);
    const Y = parseFloat(years);

    if (isNaN(P) || isNaN(R) || isNaN(Y)) {
      setResult("Please enter valid numbers.");
      return;
    }

    
    const A = P + (P * R * Y) / 100;

    setResult(
      `After ${Y} years, your investment will be worth $${A.toFixed(
        2
      )} with simple interest.`
    );
  }

  return (
    <div className="calc-wrapper">
      <div className="calc-card">
        <h2>Simple Interest Calculator</h2>

        <label>Principal Amount ($):</label>
        <input
          type="text"
          placeholder="Enter initial investment"
          onChange={(e) => setAmount(e.target.value)}
        />

        <label>Annual Interest Rate (%):</label>
        <input
          type="text"
          placeholder="Enter annual interest rate"
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Number of Years:</label>
        <input
          type="text"
          placeholder="Enter number of years"
          onChange={(e) => setYears(e.target.value)}
        />

        <button onClick={calculate}>Calculate</button>

        {result && <p className="result">{result}</p>}
      </div>
    </div>
  );
};

export default Calculator;