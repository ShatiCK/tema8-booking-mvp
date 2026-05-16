import { countFreeSlots } from '../../utils/bookingUtils';

export default function ResourceCard({ resource, active, bookings, onSelect }) {
  const Icon = resource.icon;
  const freeCount = countFreeSlots(bookings, resource.id);

  return (
    <button className={`resource-card ${active ? 'active' : ''}`} onClick={onSelect}>
      <span className="resource-icon" style={{ backgroundColor: `${resource.accent}18`, color: resource.accent }}>
        <Icon size={20} />
      </span>
      <span className="resource-content">
        <strong>{resource.name}</strong>
        <span>{resource.location}</span>
        <span className="chips">
          <em>{resource.type}</em>
          <em>{resource.capacity} мест</em>
        </span>
      </span>
      <span className="availability">
        <b>{freeCount}</b>
        свободно
      </span>
    </button>
  );
}
