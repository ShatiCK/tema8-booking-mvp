import { useState } from 'react';
import { getProfileDisplayName } from '../../utils/profileDisplay';

const initialForm = {
  name: '',
  type: 'Кабинет',
  location: '',
  capacity: '',
  equipment: '',
  description: '',
};

const bookingStatusLabels = {
  active: 'Активна',
  cancelled: 'Отменена',
  completed: 'Завершена',
};

function getBookingUserLabel(booking) {
  if (!booking.profiles) {
    return 'Пользователь не найден';
  }

  return getProfileDisplayName(booking.profiles, 'Пользователь');
}

function getBookingResourceLabel(booking) {
  return booking.resources?.name ?? 'Ресурс не найден';
}

export default function AdminPage({
  resources,
  resourcesLoading,
  resourcesError,
  onRefreshResources,
  onCreateResource,
  onToggleResourceStatus,
  adminBookings,
  adminBookingsLoading,
  adminBookingsError,
  onRefreshAdminBookings,
  onRefreshBookings,
  onCancelAdminBooking,
}) {
  const [form, setForm] = useState(initialForm);
  const [createError, setCreateError] = useState('');
  const [statusError, setStatusError] = useState('');
  const [cancelBookingError, setCancelBookingError] = useState('');

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setCreateError('');

    const equipment = form.equipment
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const capacity = form.capacity.trim() ? Number(form.capacity) : null;

    const { error } = await onCreateResource({
      name: form.name.trim(),
      type: form.type,
      location: form.location.trim(),
      capacity: Number.isNaN(capacity) ? null : capacity,
      equipment,
      description: form.description.trim() || null,
      is_active: true,
    });

    if (error) {
      setCreateError('Не удалось добавить ресурс. Проверьте права администратора.');
      return;
    }

    setForm(initialForm);
  }

  async function handleToggleStatus(resource) {
    setStatusError('');

    const isActive = resource.is_active !== false;
    const { error } = await onToggleResourceStatus(resource.id, !isActive);

    if (error) {
      setStatusError('Не удалось изменить статус ресурса. Проверьте права администратора.');
    }
  }

  async function handleCancelBooking(bookingId) {
    setCancelBookingError('');

    const { error } = await onCancelAdminBooking(bookingId);

    if (error) {
      setCancelBookingError('Не удалось отменить бронирование.');
      return;
    }

    await onRefreshBookings();
  }

  return (
    <section className="panel mine-panel">
      <div className="mine-header">
        <div>
          <p className="eyebrow">Админка</p>
          <h2>Админ-панель</h2>
        </div>
      </div>
      <p>Управление ресурсами, бронированиями и доступностью объектов.</p>

      <div className="panel-title">
        <div>
          <p className="eyebrow">Новый ресурс</p>
          <h2>Добавить ресурс</h2>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Название ресурса
          <input value={form.name} onChange={(event) => updateField('name', event.target.value)} required />
        </label>

        <label>
          Тип ресурса
          <select value={form.type} onChange={(event) => updateField('type', event.target.value)}>
            <option value="Кабинет">Кабинет</option>
            <option value="Комната">Комната</option>
            <option value="Оборудование">Оборудование</option>
          </select>
        </label>

        <label>
          Расположение
          <input value={form.location} onChange={(event) => updateField('location', event.target.value)} />
        </label>

        <label>
          Вместимость / количество
          <input
            value={form.capacity}
            onChange={(event) => updateField('capacity', event.target.value)}
            type="number"
            min="0"
          />
        </label>

        <label>
          Оснащение
          <input value={form.equipment} onChange={(event) => updateField('equipment', event.target.value)} />
        </label>

        <label>
          Описание
          <textarea
            value={form.description}
            onChange={(event) => updateField('description', event.target.value)}
            rows="3"
          />
        </label>

        <button className="primary-action" disabled={!form.name.trim()}>
          Добавить ресурс
        </button>
        {createError && <p>{createError}</p>}
      </form>

      <div className="panel-title">
        <div>
          <p className="eyebrow">Ресурсы</p>
          <h2>Управление ресурсами</h2>
        </div>
      </div>

      {resourcesLoading ? (
        <p>Загрузка ресурсов...</p>
      ) : resourcesError ? (
        <p>Не удалось загрузить ресурсы.</p>
      ) : resources.length === 0 ? (
        <p>Ресурсы не найдены.</p>
      ) : (
        <div className="booking-list admin-list">
          {statusError && <p>{statusError}</p>}
          {resources.map((resource) => (
            <article className="booking-item admin-resource-item" key={resource.id}>
              <div className="admin-item-main">
                <span className="booking-date">{resource.type}</span>
                <h3>{resource.name}</h3>
                <p>{resource.location}</p>
              </div>
              <div className="availability admin-resource-meta">
                <b>{resource.capacity ?? '—'}</b>
                {resource.is_active === false ? 'неактивен' : 'активен'}
              </div>
              <button className="admin-item-button" onClick={() => handleToggleStatus(resource)}>
                {resource.is_active === false ? 'Включить' : 'Отключить'}
              </button>
            </article>
          ))}
        </div>
      )}

      <div className="panel-title">
        <div>
          <p className="eyebrow">Бронирования</p>
          <h2>Все бронирования</h2>
        </div>
      </div>

      <button className="secondary-action admin-refresh-button" type="button" onClick={onRefreshAdminBookings}>
        Обновить бронирования
      </button>

      {adminBookingsLoading ? (
        <p>Загрузка бронирований...</p>
      ) : adminBookingsError ? (
        <p>Не удалось загрузить бронирования.</p>
      ) : adminBookings.length === 0 ? (
        <p>Бронирования не найдены.</p>
      ) : (
        <div className="booking-list admin-list">
          {cancelBookingError && <p>{cancelBookingError}</p>}
          {adminBookings.map((booking) => (
            <article className="booking-item admin-booking-item" key={booking.id}>
              <div className="admin-item-main">
                <span className="booking-date">{bookingStatusLabels[booking.status] ?? booking.status}</span>
                <h3>{booking.title}</h3>
                <p>{getBookingResourceLabel(booking)}</p>
                <p>
                  {new Date(booking.starts_at).toLocaleString('ru-RU')} —{' '}
                  {new Date(booking.ends_at).toLocaleString('ru-RU')}
                </p>
              </div>
              <div className="admin-booking-side">
                <div className="availability admin-booking-user">
                  <b>{getBookingUserLabel(booking)}</b>
                  {booking.resources?.type ?? ''}
                </div>
                {booking.status === 'active' && (
                  <button className="admin-danger-button" onClick={() => handleCancelBooking(booking.id)}>
                    Отменить
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
