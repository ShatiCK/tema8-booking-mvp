import { Building2, CalendarDays, UserRound } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, occupiedToday }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Building2 size={22} />
        </div>
        <div>
          <strong>Tema8 Booking</strong>
          <span>учебный MVP</span>
        </div>
      </div>

      <nav className="tabs" aria-label="Разделы">
        <button className={activeTab === 'booking' ? 'active' : ''} onClick={() => setActiveTab('booking')}>
          <CalendarDays size={18} />
          Бронирование
        </button>
        <button className={activeTab === 'mine' ? 'active' : ''} onClick={() => setActiveTab('mine')}>
          <UserRound size={18} />
          Мои брони
        </button>
      </nav>

      <section className="side-summary">
        <span>Занято сегодня</span>
        <strong>{occupiedToday}</strong>
        <p>Слоты обновляются из mock data внутри клиента.</p>
      </section>
    </aside>
  );
}
