import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Building2,
  CalendarDays,
  Check,
  Clock3,
  DoorOpen,
  Filter,
  Laptop,
  MonitorUp,
  PackageCheck,
  Search,
  Settings2,
  UserRound,
  Video,
  X,
} from 'lucide-react';
import './styles.css';

const resources = [
  {
    id: 'cab-101',
    name: 'Кабинет 101',
    type: 'Кабинет',
    location: 'Корпус A, 1 этаж',
    capacity: 4,
    equipment: ['Доска', 'Монитор'],
    accent: '#1c7c54',
    icon: DoorOpen,
  },
  {
    id: 'room-204',
    name: 'Переговорная 204',
    type: 'Комната',
    location: 'Корпус B, 2 этаж',
    capacity: 10,
    equipment: ['Проектор', 'Видеосвязь'],
    accent: '#2563eb',
    icon: Video,
  },
  {
    id: 'lab-audio',
    name: 'Аудио лаборатория',
    type: 'Комната',
    location: 'Медиацентр',
    capacity: 6,
    equipment: ['Микрофоны', 'Звуковая карта'],
    accent: '#b45309',
    icon: MonitorUp,
  },
  {
    id: 'notebook-set',
    name: 'Комплект ноутбуков',
    type: 'Оборудование',
    location: 'Ресурсный центр',
    capacity: 8,
    equipment: ['8 ноутбуков', 'Зарядная станция'],
    accent: '#7c3aed',
    icon: Laptop,
  },
  {
    id: 'projector',
    name: 'Мобильный проектор',
    type: 'Оборудование',
    location: 'Кабинет выдачи',
    capacity: 1,
    equipment: ['HDMI', 'Пульт', 'Экран'],
    accent: '#dc2626',
    icon: PackageCheck,
  },
];

const days = [
  { key: 'mon', label: 'Пн', date: '20.04' },
  { key: 'tue', label: 'Вт', date: '21.04' },
  { key: 'wed', label: 'Ср', date: '22.04' },
  { key: 'thu', label: 'Чт', date: '23.04' },
  { key: 'fri', label: 'Пт', date: '24.04' },
];

const times = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30'];

const initialBookings = [
  {
    id: 'b-1',
    resourceId: 'room-204',
    day: 'mon',
    time: '10:30',
    title: 'Проектная встреча',
    owner: 'Анна Смирнова',
  },
  {
    id: 'b-2',
    resourceId: 'room-204',
    day: 'wed',
    time: '13:30',
    title: 'Защита макета',
    owner: 'Иван Петров',
  },
  {
    id: 'b-3',
    resourceId: 'cab-101',
    day: 'tue',
    time: '09:00',
    title: 'Консультация',
    owner: 'Мария Волкова',
  },
  {
    id: 'b-4',
    resourceId: 'notebook-set',
    day: 'fri',
    time: '12:00',
    title: 'Практикум',
    owner: 'Дмитрий Орлов',
  },
  {
    id: 'b-5',
    resourceId: 'projector',
    day: 'thu',
    time: '15:00',
    title: 'Лекция',
    owner: 'Елена Ким',
  },
];

const typeOptions = ['Все', 'Кабинет', 'Комната', 'Оборудование'];

function App() {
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

  const visibleResources = useMemo(() => {
    return resources.filter((resource) => {
      const matchesType = typeFilter === 'Все' || resource.type === typeFilter;
      const text = `${resource.name} ${resource.location} ${resource.equipment.join(' ')}`.toLowerCase();
      return matchesType && text.includes(query.trim().toLowerCase());
    });
  }, [query, typeFilter]);

  const selectedResource = resources.find((item) => item.id === selectedResourceId) ?? resources[0];
  const slotBooking = bookings.find(
    (booking) =>
      booking.resourceId === selectedResource.id &&
      booking.day === selectedSlot.day &&
      booking.time === selectedSlot.time,
  );
  const myBookings = bookings.filter((booking) => booking.owner === form.owner);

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
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">
            <Building2 size={22} />
          </div>
          <div>
            <strong>Tema8 Booking</strong>
            <span>учебный MVP</span>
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
        </nav>

        <section className="side-summary">
          <span>Занято сегодня</span>
          <strong>{bookings.filter((booking) => booking.day === 'wed').length}</strong>
          <p>Слоты обновляются из mock data внутри клиента.</p>
        </section>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Сервис бронирования</p>
            <h1>Кабинеты, комнаты и оборудование</h1>
          </div>
          <div className="status-pill">
            <span className="dot"></span>
            {bookings.length} активных броней
          </div>
        </header>

        {activeTab === 'booking' ? (
          <div className="booking-layout">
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
                    onSelect={() => selectResource(resource.id)}
                  />
                ))}
              </div>
            </section>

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

function ResourceCard({ resource, active, bookings, onSelect }) {
  const Icon = resource.icon;
  const bookedCount = bookings.filter((booking) => booking.resourceId === resource.id).length;
  const totalSlots = days.length * times.length;
  const freeCount = totalSlots - bookedCount;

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

function CalendarGrid({ bookings, resource, selectedSlot, onSelect }) {
  return (
    <div className="calendar-grid">
      <div className="grid-corner">Время</div>
      {days.map((day) => (
        <div className="day-head" key={day.key}>
          <strong>{day.label}</strong>
          <span>{day.date}</span>
        </div>
      ))}

      {times.map((time) => (
        <React.Fragment key={time}>
          <div className="time-head">{time}</div>
          {days.map((day) => {
            const booking = bookings.find(
              (item) => item.resourceId === resource.id && item.day === day.key && item.time === time,
            );
            const isSelected = selectedSlot.day === day.key && selectedSlot.time === time;

            return (
              <button
                key={`${day.key}-${time}`}
                className={`slot ${booking ? 'busy' : 'free'} ${isSelected ? 'selected' : ''}`}
                onClick={() => onSelect({ day: day.key, time })}
              >
                {booking ? (
                  <>
                    <X size={15} />
                    <span>Занято</span>
                  </>
                ) : (
                  <>
                    <Check size={15} />
                    <span>Свободно</span>
                  </>
                )}
              </button>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
}

function BookingForm({ form, resource, selectedSlot, slotBooking, onChange, onSubmit }) {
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
          <p>{slotBooking.owner}</p>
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
    </form>
  );
}

function MyBookings({ bookings, allBookings, owner, onOwnerChange, onCancel }) {
  return (
    <section className="panel mine-panel">
      <div className="mine-header">
        <div>
          <p className="eyebrow">Личный раздел</p>
          <h2>Мои бронирования</h2>
        </div>
        <label className="owner-filter">
          <UserRound size={17} />
          <input value={owner} onChange={(event) => onOwnerChange(event.target.value)} />
        </label>
      </div>

      <div className="stats-row">
        <Stat label="Мои брони" value={bookings.length} />
        <Stat label="Всего занято" value={allBookings.length} />
        <Stat label="Ресурсов" value={resources.length} />
      </div>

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

function findFirstFreeSlot(resourceId, bookingList) {
  for (const day of days) {
    for (const time of times) {
      const busy = bookingList.some(
        (booking) => booking.resourceId === resourceId && booking.day === day.key && booking.time === time,
      );
      if (!busy) {
        return { day: day.key, time };
      }
    }
  }
  return null;
}

createRoot(document.getElementById('root')).render(<App />);
