import "./App.css";
import User from "./User";
import College from "./College";
import Admin from "./Admin";

function App() {
  // let name = "Md Mustaqeem";
  // let age = 25;

  let userObj = {
    name: "Md Mustaqeem",
    age: "25",
    email: "md!test.com",
  };
  let userObj1 = {
    name: "Md Mustaqeem",
    age: "25",
    email: "md!test.com",
  };

  let collageName = ["MANUU", "DU", "JMI", "AMU"];

  return (
    <>
      <h1>Props</h1>
      <hr />
      {/* this is static */}
      {/* <User name={"Md Mustaqeem"} age={25} /> */}
      {/* this is Dynamic */}
      {/* <User name={name} age={age} /> */}

      <College name={collageName[0]} />
      <User user={userObj} />
      <User user={userObj1} />

      {/* <Admin name="Admin Controler" />
      <Admin name="Register  User" /> */}

      {/* iss me  */}
      <Admin color="yellow">
        <h1>Hello, I am Admin</h1>
      </Admin>

      <Admin>
        <p>Hello, Md Mustaqeem</p>
      </Admin>
    </>
  );
}

export default App;
