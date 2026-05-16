import { Building2, CalendarDays, Settings2, UserRound } from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, occupiedToday, isAdmin }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark">
          <Building2 size={22} />
        </div>
        <div>
          <strong>CampusReserve</strong>
          <span>система бронирования</span>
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
        {isAdmin && (
          <button className={activeTab === 'admin' ? 'active' : ''} onClick={() => setActiveTab('admin')}>
            <Settings2 size={18} />
            Админка
          </button>
        )}
      </nav>

      <section className="side-summary">
        <span>Занято в расписании</span>
        <strong>{occupiedToday}</strong>
        <p>Активные бронирования в текущем расписании.</p>
      </section>
    </aside>
  );
}
