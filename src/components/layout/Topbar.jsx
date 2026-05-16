export default function Topbar({ activeBookingsCount }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Сервис бронирования</p>
        <h1>Кабинеты, комнаты и оборудование</h1>
      </div>
      <div className="status-pill">
        <span className="dot"></span>
        {activeBookingsCount} активных броней
      </div>
    </header>
  );
}
