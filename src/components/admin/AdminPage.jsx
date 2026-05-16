import { useState } from 'react';

const initialForm = {
  name: '',
  type: 'Кабинет',
  location: '',
  capacity: '',
  equipment: '',
  description: '',
};

export default function AdminPage({
  resources,
  resourcesLoading,
  resourcesError,
  onCreateResource,
  onToggleResourceStatus,
}) {
  const [form, setForm] = useState(initialForm);
  const [createError, setCreateError] = useState('');
  const [statusError, setStatusError] = useState('');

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

  return (
    <section className="panel mine-panel">
      <div className="mine-header">
        <div>
          <p className="eyebrow">Админка</p>
          <h2>Админ-панель</h2>
        </div>
      </div>
      <p>Здесь будет управление ресурсами и бронированиями.</p>

      <div className="panel-title">
        <div>
          <p className="eyebrow">Новый ресурс</p>
          <h2>Добавить ресурс</h2>
        </div>
      </div>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          name
          <input value={form.name} onChange={(event) => updateField('name', event.target.value)} required />
        </label>

        <label>
          type
          <select value={form.type} onChange={(event) => updateField('type', event.target.value)}>
            <option value="Кабинет">Кабинет</option>
            <option value="Комната">Комната</option>
            <option value="Оборудование">Оборудование</option>
          </select>
        </label>

        <label>
          location
          <input value={form.location} onChange={(event) => updateField('location', event.target.value)} />
        </label>

        <label>
          capacity
          <input
            value={form.capacity}
            onChange={(event) => updateField('capacity', event.target.value)}
            type="number"
            min="0"
          />
        </label>

        <label>
          equipment
          <input value={form.equipment} onChange={(event) => updateField('equipment', event.target.value)} />
        </label>

        <label>
          description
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
        <div className="booking-list">
          {statusError && <p>{statusError}</p>}
          {resources.map((resource) => (
            <article className="booking-item" key={resource.id}>
              <div>
                <span className="booking-date">{resource.type}</span>
                <h3>{resource.name}</h3>
                <p>{resource.location}</p>
              </div>
              <div className="availability">
                <b>{resource.capacity ?? '—'}</b>
                {resource.is_active === false ? 'неактивен' : 'активен'}
              </div>
              <button onClick={() => handleToggleStatus(resource)}>
                {resource.is_active === false ? 'Включить' : 'Отключить'}
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
