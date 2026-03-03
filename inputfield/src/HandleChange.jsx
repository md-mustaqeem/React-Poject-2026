import { useState } from "react";

function HandleChange() {
  // ✅ state INSIDE component
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // ✅ event handler
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData, // keep old values
      [name]: value, // update current field
    });
  };

  return (
    <div>
      <input
        type="text"
        name="username"
        placeholder="Username"
        value={formData.username}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />

      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
}

export default HandleChange;
