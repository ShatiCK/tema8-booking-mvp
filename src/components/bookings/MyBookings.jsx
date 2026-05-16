import { CalendarDays, UserRound } from 'lucide-react';
import { days, resources } from '../../data/mockData';

export default function MyBookings({ bookings, allBookings, owner, onCancel, cancelError }) {
  return (
    <section className="panel mine-panel">
      <div className="mine-header">
        <div>
          <p className="eyebrow">Личный раздел</p>
          <h2>Мои бронирования</h2>
        </div>
        <label className="owner-filter">
          <UserRound size={17} />
          <input value={owner} readOnly />
        </label>
      </div>

      <div className="stats-row">
        <Stat label="Мои брони" value={bookings.length} />
        <Stat label="Всего занято" value={allBookings.length} />
        <Stat label="Ресурсов" value={resources.length} />
      </div>

      {cancelError && <p>{cancelError}</p>}

      <div className="booking-list">
        {bookings.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={32} />
            <strong>Для этого пользователя пока нет броней</strong>
            <span>Создайте заявку на вкладке бронирования, и она появится здесь.</span>
          </div>
        ) : (
          bookings.map((booking) => {
            const resource = resources.find((item) => item.id === booking.resourceId);
            const day = days.find((item) => item.key === booking.day);

            return (
              <article className="booking-item" key={booking.id}>
                <div>
                  <span className="booking-date">
                    {day?.label}, {day?.date} в {booking.time}
                  </span>
                  <h3>{booking.title}</h3>
                  <p>
                    {resource?.name} · {resource?.location}
                  </p>
                  <p>Кто забронировал: {booking.owner || owner}</p>
                </div>
                <button onClick={() => onCancel(booking.id)}>Отменить</button>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
