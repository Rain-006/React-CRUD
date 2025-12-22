import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Header.css";

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <h2 className="logo">ReactApp</h2>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">О нас</Link>
        <Link to="/contacts">Контакты</Link>
        {user && <Link to="/basket">Корзина</Link>}
      </nav>

      <div className="auth">
        {user ? (
          <>
            <span>{user.username}</span>
            <button onClick={logout}>Выйти</button>
          </>
        ) : (
          <>
            <Link to="/login">Вход</Link>
            <Link to="/register">Регистрация</Link>
          </>
        )}
      </div>
    </header>
  );
}
