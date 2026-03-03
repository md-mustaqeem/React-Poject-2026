import { useState } from "react";
import "./App.css";
import User from "./User";

function App() {
  const [dispaly, setDisplay] = useState(true);
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>Hello, </h1>
      <button onClick={() => setDisplay(!dispaly)}>Toggle</button>
      {/* {dispaly ? <h1>Md Mustaqeem</h1> : null} */}
      {dispaly ? <User /> : null}

      <hr />
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Count</button>
      {count == 0 ? (
        <h1>Condition 1</h1>
      ) : count == 1 ? (
        <h1>Condition 2</h1>
      ) : count == 2 ? (
        <h1>Condition 2</h1>
      ) : count == 3 ? (
        <h1>Condition 3</h1>
      ) : (
        <h1>Other Condtion</h1>
      )}
    </>
  );
}

export default App;
