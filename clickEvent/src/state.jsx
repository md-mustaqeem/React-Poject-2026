import { useState } from "react";

function Student() {
  const [name, setName] = useState("Mustaqeem");
  const changeName = () => {
    setName("Md Mustaqeem");
  };
  return (
    <div>
      <h1>Student Name: {name} </h1>
      <button onClick={changeName}>Change Name</button>
    </div>
  );
}
export default Student;
