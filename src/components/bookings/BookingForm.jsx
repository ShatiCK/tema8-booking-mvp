import { Check, X } from 'lucide-react';
import { days } from '../../data/mockData';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function getBookingOwnerLabel(booking) {
  const owner = booking?.owner?.trim();
  const fullName = booking?.fullName?.trim();

  if (owner && !uuidPattern.test(owner)) {
    return owner;
  }

  if (fullName) {
    return fullName;
  }

  if (booking?.hasProfile || booking?.ownerId || booking?.userId) {
    return 'Студент группы ФБИ-33';
  }

  return 'Пользователь';
}

export default function BookingForm({ form, resource, selectedSlot, slotBooking, onChange, onSubmit, error }) {
  const day = days.find((item) => item.key === selectedSlot.day);

  return (
    <form className="booking-form" onSubmit={onSubmit}>
      <div className={`slot-state ${slotBooking ? 'is-busy' : 'is-free'}`}>
        {slotBooking ? <X size={18} /> : <Check size={18} />}
        <div>
          <strong>{slotBooking ? 'Слот занят' : 'Слот свободен'}</strong>
          <span>
            {day?.label}, {day?.date} в {selectedSlot.time}
          </span>
        </div>
      </div>

      {slotBooking && (
        <div className="busy-details">
          <span>Текущая бронь</span>
          <strong>{slotBooking.title}</strong>
          <p>Кто забронировал: {getBookingOwnerLabel(slotBooking)}</p>
        </div>
      )}

      <label>
        Ресурс
        <input value={`${resource.name}, ${resource.location}`} readOnly />
      </label>

      <label>
        Цель бронирования
        <input
          value={form.title}
          onChange={(event) => onChange((current) => ({ ...current, title: event.target.value }))}
          placeholder="Например: консультация по проекту"
        />
      </label>

      <label>
        Кто бронирует
        <input
          value={form.owner}
          onChange={(event) => onChange((current) => ({ ...current, owner: event.target.value }))}
          placeholder="ФИО или группа"
        />
      </label>

      <label>
        Комментарий
        <textarea
          value={form.comment}
          onChange={(event) => onChange((current) => ({ ...current, comment: event.target.value }))}
          placeholder="Дополнительные пожелания"
          rows="4"
        />
      </label>

      <button className="primary-action" disabled={Boolean(slotBooking) || !form.title.trim() || !form.owner.trim()}>
        Забронировать
      </button>
      {error && <p>{error}</p>}
    </form>
  );
}
