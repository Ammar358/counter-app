import { useState } from "react";
import Counter from "./components/counter";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="app">
      <div className="card">
        <h1 className="title">React Counter App</h1>

        <Counter
          count={count}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onReset={handleReset}
        />
      </div>
    </div>
  );
}

export default App;