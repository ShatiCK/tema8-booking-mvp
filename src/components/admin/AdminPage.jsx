export default function AdminPage({ resources, resourcesLoading, resourcesError }) {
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
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
