import React, { useContext, useState } from "react";
import useInput from "../hooks/useInput";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const name = useInput("");
  const email = useInput("");
  const password = useInput("");
  const confirm = useInput("");
  const { register } = useContext(AuthContext);
  const [error, setError] = useState(null);
  const nav = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    if (password.value !== confirm.value) {
      setError("Password dan confirm password tidak sama");
      return;
    }
    const res = await register({
      name: name.value,
      email: email.value,
      password: password.value,
    });
    if (res && (res.error || res.status === "fail")) {
      setError(res.message || res.error || "Gagal registrasi");
    } else {
      nav("/login");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={onSubmit}>
        <label>Nama</label>
        <input value={name.value} onChange={name.onChange} required />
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
        <label>Confirm Password</label>
        <input
          type="password"
          value={confirm.value}
          onChange={confirm.onChange}
          required
        />
        {error && <p style={{ color: "red" }}>{error}</p>}
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
