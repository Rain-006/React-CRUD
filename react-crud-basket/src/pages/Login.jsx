import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    const success = login(username, password);
    if (success) navigate("/");
    else alert("Неверный логин или пароль");
  };

  return (
    <form onSubmit={submit}>
      <h2>Вход</h2>
      <input placeholder="Логин" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Пароль" onChange={e => setPassword(e.target.value)} />
      <button>Войти</button>
    </form>
  );
}
