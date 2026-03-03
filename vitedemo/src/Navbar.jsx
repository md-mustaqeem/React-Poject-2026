function Navbar() {
  function showMessage() {
    alert("Hello, you clicked the button!");
  }

  function sum(a, b) {
    return a + b;
  }

  return (
    <div>
      <h1>{sum(100, 390)}</h1>
      <h1>This is Navbar: {sum()} </h1>

      <button onClick={showMessage}>Click Me</button>
    </div>
  );
}

function sum() {
  return 10 + 20;
}

export default Navbar;
