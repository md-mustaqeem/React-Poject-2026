import { useState } from "react";
import ClickEvent from "./clickEvent";
import Student from "./state";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Student />
      <ClickEvent />
    </>
  );
}

export default App;
