import img from "./image/img.webp";

function Header() {
  return (
    <header>
      <h4>Hello react JS</h4>
      <Main1 />
      <Logo /> {/* Nested Component 1 */}
      <Menu />
      <hr />
      <img src={img} width={150} height={150} />
      <ul>
        <li>In React JSX, a button is </li>
        <li>created using the normal HTML </li>
        <li>but it supports React’s event handling (like onClick) </li>

        <button onClick={() => alert("Hello")}>Click</button>
      </ul>
    </header>
  );
}

function Main1() {
  return <h3>Hello Md , How Are You</h3>;
}

function Logo() {
  return <h2>🌐 My Website</h2>;
}

function Menu() {
  return (
    <ul>
      <li>Home</li>
      <li>About</li>
      <li>Contact</li>
    </ul>
  );
}

export default Header;
