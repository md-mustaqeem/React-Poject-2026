import { useState } from "react";

function InputHandle() {
  const [name, setName] = useState("");

  const textClr = () => {
    setName("");
  };
  return (
    <>
      <h1>
        <input
          style={{ height: "30px", width: "300px" }}
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter Yor Name"
        />
      </h1>
      <h2>{name}</h2>

      <button onClick={textClr}>Clear Text</button>
    </>
  );
}
export default InputHandle;
