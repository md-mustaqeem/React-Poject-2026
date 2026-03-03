import { useState } from "react";
import Header from "./header";
import Navbar from "./Navbar";
import Footer, { Login, username } from "./footerComponent";

const userN = "Md Mustaqeem";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <h1>
        <button
          style={{ backgroundColor: "red", color: "white", padding: "10px" }}
          onClick={() => alert("Hello")}
        >
          Click Me
        </button>
      </h1>
      <h1>Hello, {userN}</h1>
      <Navbar />
      <Header />
      <Footer />
      <Login />
      <h3>{username}</h3>
    </>
  );
}
export default App;
