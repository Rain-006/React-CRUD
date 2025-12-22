import "../styles/Contacts.css";

export default function Contacts() {
  return (
    <div className="contacts">
      <h2>Контакты</h2>

      <ul>
        <li>Email: example@mail.com</li>
        <li>Телефон: +996 700 123 456</li>
        <li>Telegram: @react_exam</li>
      </ul>

      <form className="contact-form">
        <h3>Обратная связь</h3>
        <input placeholder="Ваше имя" />
        <input placeholder="Email" />
        <textarea placeholder="Сообщение"></textarea>
        <button>Отправить</button>
      </form>
    </div>
  );
}
