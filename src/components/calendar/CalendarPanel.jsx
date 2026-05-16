import { Clock3 } from 'lucide-react';
import CalendarGrid from './CalendarGrid';

export default function CalendarPanel({ selectedResource, bookings, selectedSlot, setSelectedSlot }) {
  return (
    <section className="panel calendar-panel">
      <div className="panel-title">
        <div>
          <p className="eyebrow">Расписание</p>
          <h2>{selectedResource.name}</h2>
        </div>
        <div className="mini-meta">
          <Clock3 size={16} />
          09:00-18:00
        </div>
      </div>

      <CalendarGrid
        bookings={bookings}
        resource={selectedResource}
        selectedSlot={selectedSlot}
        onSelect={setSelectedSlot}
      />
    </section>
  );
}
