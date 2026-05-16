import React, { useMemo, useState } from 'react';
import { Clock3, Settings2 } from 'lucide-react';
import BookingForm from './components/bookings/BookingForm';
import MyBookings from './components/bookings/MyBookings';
import CalendarGrid from './components/calendar/CalendarGrid';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import ResourcePanel from './components/resources/ResourcePanel';
import { initialBookings, resources, typeOptions } from './data/mockData';
import { filterResources, findBookingForSlot, findFirstFreeSlot } from './utils/bookingUtils';

export default function App() {
  const [activeTab, setActiveTab] = useState('booking');
  const [typeFilter, setTypeFilter] = useState('Все');
  const [query, setQuery] = useState('');
  const [selectedResourceId, setSelectedResourceId] = useState(resources[0].id);
  const [selectedSlot, setSelectedSlot] = useState({ day: 'wed', time: '10:30' });
  const [bookings, setBookings] = useState(initialBookings);
  const [form, setForm] = useState({
    title: '',
    owner: 'Студент группы ИС-21',
    comment: '',
  });

  const visibleResources = useMemo(() => filterResources(resources, typeFilter, query), [query, typeFilter]);

  const selectedResource = resources.find((item) => item.id === selectedResourceId) ?? resources[0];
  const slotBooking = findBookingForSlot(bookings, selectedResource.id, selectedSlot.day, selectedSlot.time);
  const myBookings = bookings.filter((booking) => booking.owner === form.owner);
  const occupiedToday = bookings.filter((booking) => booking.day === 'wed').length;
  const activeBookingsCount = bookings.length;

  function selectResource(resourceId) {
    setSelectedResourceId(resourceId);
    const firstFreeSlot = findFirstFreeSlot(resourceId, bookings);
    if (firstFreeSlot) {
      setSelectedSlot(firstFreeSlot);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (slotBooking || !form.title.trim() || !form.owner.trim()) {
      return;
    }

    setBookings((current) => [
      ...current,
      {
        id: `b-${Date.now()}`,
        resourceId: selectedResource.id,
        day: selectedSlot.day,
        time: selectedSlot.time,
        title: form.title.trim(),
        owner: form.owner.trim(),
      },
    ]);
    setForm((current) => ({ ...current, title: '', comment: '' }));
    setActiveTab('mine');
  }

  function cancelBooking(bookingId) {
    setBookings((current) => current.filter((booking) => booking.id !== bookingId));
  }

  return (
    <main className="app-shell">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} occupiedToday={occupiedToday} />

      <section className="workspace">
        <Topbar activeBookingsCount={activeBookingsCount} />

        {activeTab === 'booking' ? (
          <div className="booking-layout">
            <ResourcePanel
              query={query}
              setQuery={setQuery}
              typeFilter={typeFilter}
              setTypeFilter={setTypeFilter}
              typeOptions={typeOptions}
              visibleResources={visibleResources}
              selectedResource={selectedResource}
              setSelectedResource={selectResource}
              bookings={bookings}
            />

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

            <section className="panel form-panel">
              <div className="panel-title">
                <div>
                  <p className="eyebrow">Новая бронь</p>
                  <h2>Детали заявки</h2>
                </div>
                <Settings2 size={18} />
              </div>

              <BookingForm
                form={form}
                resource={selectedResource}
                selectedSlot={selectedSlot}
                slotBooking={slotBooking}
                onChange={setForm}
                onSubmit={handleSubmit}
              />
            </section>
          </div>
        ) : (
          <MyBookings
            bookings={myBookings}
            allBookings={bookings}
            owner={form.owner}
            onOwnerChange={(owner) => setForm((current) => ({ ...current, owner }))}
            onCancel={cancelBooking}
          />
        )}
      </section>
    </main>
  );
}
