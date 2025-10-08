import React, { useContext, useState } from "react";
import useInput from "../hooks/useInput";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const email = useInput("");
  const password = useInput("");
  const { login } = useContext(AuthContext);
  const [error, setError] = useState(null);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    const res = await login({ email: email.value, password: password.value });
    if (!res.success) {
      setError(res.error || "Login gagal");
      return;
    }
    nav("/");
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <label>Email</label>
        <input
          type="email"
          value={email.value}
          onChange={email.onChange}
          required
        />
        <label>Password</label>
        <input
          type="password"
          value={password.value}
          onChange={password.onChange}
          required
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
