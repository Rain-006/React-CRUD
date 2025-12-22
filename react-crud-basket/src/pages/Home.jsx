import "../styles/Home.css";

export default function Home() {
  return (
    <div className="home">
      <h1>React CRUD Exam Project</h1>

      <p className="home-description">
        Данный проект демонстрирует навыки работы с React, CRUD-операциями,
        API, маршрутизацией и авторизацией пользователей.
      </p>

      <div className="cards">
        <div className="card">
          <h3>📦 CRUD</h3>
          <p>Добавление, редактирование и удаление данных</p>
        </div>

        <div className="card">
          <h3>🔐 Авторизация</h3>
          <p>Регистрация и вход с хранением данных</p>
        </div>

        <div className="card">
          <h3>🌐 API</h3>
          <p>Работа с JSON Server и внешними данными</p>
        </div>
      </div>
    </div>
  );
}
