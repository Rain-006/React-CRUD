import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Auth.css";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Заполните все поля");
      return;
    }
    register(username, password);
    navigate("/");
  };

  return (
    <form onSubmit={submit}>
      <h2>Регистрация</h2>
      <input placeholder="Логин" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Пароль" onChange={e => setPassword(e.target.value)} />
      <button>Зарегистрироваться</button>
    </form>
  );
}
