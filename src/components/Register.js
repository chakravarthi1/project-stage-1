import React, { useState } from "react";

function Register({ onRegister }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    year: "",
    phone: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email.includes("stpetershyd.com")) {
      alert("Only college email allowed!");
      return;
    }
    onRegister({ ...form, skills: [] }); 
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input
        placeholder="Full Name"
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="email"
        placeholder="College Email"
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        required
      />
      <input
        placeholder="Department"
        onChange={(e) => setForm({ ...form, department: e.target.value })}
      />
      <input
        placeholder="Year"
        onChange={(e) => setForm({ ...form, year: e.target.value })}
      />
      <input
        type="tel"
        placeholder="Phone Number"
        onChange={(e) => setForm({ ...form, phone: e.target.value })}
      />
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;
