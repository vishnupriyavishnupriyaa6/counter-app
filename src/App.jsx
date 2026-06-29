import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="main">
      <div className="card">
        <h1>Counter App</h1>

        <div className="circle">
          <span>{count}</span>
        </div>

        <div className="buttons">
          <button className="minus" onClick={() => count > 0 && setCount(count - 1)}>
            -
          </button>

          <button className="plus" onClick={() => setCount(count + 1)}>
            +
          </button>

          <button className="reset" onClick={() => setCount(0)}>
            ↻
          </button>
        </div>

        <button className="reset-btn" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;