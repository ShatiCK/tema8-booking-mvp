import { useMemo, useState } from 'react';
import { initialBookings, resources, typeOptions } from '../data/mockData';
import { filterResources, findBookingForSlot, findFirstFreeSlot } from '../utils/bookingUtils';

export default function useBookingState() {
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

  return {
    activeTab,
    setActiveTab,
    typeFilter,
    setTypeFilter,
    query,
    setQuery,
    selectedSlot,
    setSelectedSlot,
    bookings,
    form,
    setForm,
    typeOptions,
    visibleResources,
    selectedResource,
    slotBooking,
    myBookings,
    occupiedToday,
    activeBookingsCount,
    selectResource,
    handleSubmit,
    cancelBooking,
  };
}
