import { useState } from "react";
import "./App.css";

function App() {
  // 1. STATE: Store the inputs
  const [bill, setBill] = useState("");
  const [tipPercentage, setTipPercentage] = useState(10); // Default 10%
  const [people, setPeople] = useState(1);

  // 2. CALCULATIONS: 
  // We calculate these "on the fly" every time the state changes.
  // We avoid division by zero by checking if people > 0.
  const billNum = parseFloat(bill);
  const peopleNum = parseInt(people);

  // Validations to ensure we have numbers to work with
  const isBillValid = !isNaN(billNum) && billNum > 0;
  const isPeopleValid = !isNaN(peopleNum) && peopleNum > 0;

  // Math Logic
  const tipAmount = isBillValid ? billNum * (tipPercentage / 100) : 0;
  const totalBill = isBillValid ? billNum + tipAmount : 0;
  
  const tipPerPerson = (isPeopleValid && isBillValid) ? tipAmount / peopleNum : 0;
  const totalPerPerson = (isPeopleValid && isBillValid) ? totalBill / peopleNum : 0;

  // 3. HANDLERS
  const handleReset = () => {
    setBill("");
    setTipPercentage(10);
    setPeople(1);
  };

  return (
    <div className="container">
      <div className="calculator-card">
        <div className="input-section">
          
          <div className="input-group">
            <label>Bill Amount ($)</label>
            <input
              type="number"
              placeholder="0.00"
              value={bill}
              onChange={(e) => setBill(e.target.value)}
              min="0"
            />
          </div>

          <div className="input-group">
            <label>Select Tip %</label>
            <div className="tip-grid">
              {[5, 10, 15, 25, 50].map((perc) => (
                <button
                  key={perc}
                  className={tipPercentage === perc ? "active-tip" : ""}
                  onClick={() => setTipPercentage(perc)}
                >
                  {perc}%
                </button>
              ))}

              <input
                type="number"
                placeholder="Custom"
                className="custom-tip"
                onChange={(e) => setTipPercentage(parseFloat(e.target.value))}
                min="0"
              />
            </div>
          </div>

          <div className="input-group">
            <label>Number of People</label>
            <input
              type="number"
              value={people}
              onChange={(e) => setPeople(e.target.value)}
              min="1"
              className={people === "0" ? "error" : ""}
            />
            {people === "0" && <span className="error-msg">Can't be zero</span>}
          </div>
        </div>

        <div className="result-section">
          <div className="result-row">
            <div>
              <p className="label">Tip Amount</p>
              <p className="sub-label">/ person</p>
            </div>
            <div className="amount">${tipPerPerson.toFixed(2)}</div>
          </div>

          <div className="result-row">
            <div>
              <p className="label">Total</p>
              <p className="sub-label">/ person</p>
            </div>
            <div className="amount">${totalPerPerson.toFixed(2)}</div>
          </div>

          <button className="reset-btn" onClick={handleReset}>
            RESET
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;