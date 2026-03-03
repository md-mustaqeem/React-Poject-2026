import { useState } from "react";

function ClickEvent() {
  function clickMe(name) {
    alert(name);
  }

  const apple = () => {
    alert("Hello");
  };

  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  function claculateSum(a, b) {
    return a + b;
  }
  function showResult() {
    const rs = claculateSum(100, 400);
    alert("Sum is : " + rs);
  }

  return (
    <>
      <h1>Click Event</h1>
      <hr />
      <h1>
        <button onClick={showResult}>Add Sum</button>
        <hr />
        <h2>{count}</h2>
        <button onClick={increase}>Increase</button>
      </h1>
      <hr />
      <button onClick={() => clickMe("orange")}>Click</button>
      {/* <button onClick={apple}>Click</button> */}
    </>
  );
}
export default ClickEvent;
