import { Filter, Search } from 'lucide-react';
import ResourceCard from './ResourceCard';

export default function ResourcePanel({
  query,
  setQuery,
  typeFilter,
  setTypeFilter,
  typeOptions,
  visibleResources,
  selectedResource,
  setSelectedResource,
  bookings,
}) {
  return (
    <section className="panel resource-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Ресурсы</p>
          <h2>Выберите объект</h2>
        </div>
        <Filter size={18} />
      </div>

      <div className="search-row">
        <Search size={17} />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Поиск по названию или оснащению"
        />
      </div>

      <div className="segmented" aria-label="Фильтр по типу">
        {typeOptions.map((type) => (
          <button
            key={type}
            className={typeFilter === type ? 'selected' : ''}
            onClick={() => setTypeFilter(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="resource-list">
        {visibleResources.map((resource) => (
          <ResourceCard
            key={resource.id}
            resource={resource}
            active={resource.id === selectedResource.id}
            bookings={bookings}
            onSelect={() => setSelectedResource(resource.id)}
          />
        ))}
      </div>
    </section>
  );
}
