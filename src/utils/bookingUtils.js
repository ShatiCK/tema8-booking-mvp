import { days, times } from '../data/mockData';

export function filterResources(resources, typeFilter, query) {
  return resources.filter((resource) => {
    const matchesType = typeFilter === 'Все' || resource.type === typeFilter;
    const text = `${resource.name} ${resource.location} ${resource.equipment.join(' ')}`.toLowerCase();
    return matchesType && text.includes(query.trim().toLowerCase());
  });
}

export function findBookingForSlot(bookings, resourceId, dayKey, time) {
  return bookings.find(
    (booking) => booking.resourceId === resourceId && booking.day === dayKey && booking.time === time,
  );
}

export function countFreeSlots(bookings, resourceId) {
  const bookedCount = bookings.filter((booking) => booking.resourceId === resourceId).length;
  const totalSlots = days.length * times.length;
  return totalSlots - bookedCount;
}

export function findFirstFreeSlot(resourceId, bookingList) {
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
