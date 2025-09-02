import React, { useState } from "react";

function Login({ onLogin, goRegister }) {
  const [email, setEmail] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email.includes("stpetershyd.com")) {
      onLogin();
    } else {
      alert("Use your college email only!");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input type="email" placeholder="College Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <button type="submit">Login</button>
      <p>New user? <span onClick={goRegister} style={{color:"blue", cursor:"pointer"}}>Register</span></p>
    </form>
  );
}

export default Login;
