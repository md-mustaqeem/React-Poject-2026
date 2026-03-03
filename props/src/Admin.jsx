function Admin({ children, color = "orange" }) {
  return (
    <div
      style={{
        color: color,
        border: " 10px solid green",
        width: " 400px ",
        margin: "10px",
      }}
    >
      {children}
      {/* <p>Hello, I am Admin {name}</p> */}

      {/* ye jo div ke under p tag hai ab ham is Admin component me 
      display nahi krwana hai iss App().jsm me display karwana hai */}
    </div>
  );
}
export default Admin;
