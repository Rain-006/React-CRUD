import "../styles/About.css";

export default function About() {
  return (
    <div className="about">
      <h2>О проекте</h2>

      <p>
        Экзаменационный проект по дисциплине
        <strong> Programming Languages I</strong>.
      </p>

      <p>
        Проект разработан с использованием React и демонстрирует
        работу с компонентами, состоянием, маршрутизацией,
        CRUD-операциями и авторизацией пользователей.
      </p>

      <p>
        Все данные хранятся в LocalStorage и через фейковый API.
      </p>
    </div>
  );
}
