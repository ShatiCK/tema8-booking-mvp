import { days, times } from '../data/mockData';
import { getProfileDisplayName } from './profileDisplay';

export const APP_TIME_ZONE = 'Asia/Novosibirsk';
const BOOKING_YEAR = 2026;
const BOOKING_DURATION_MINUTES = 90;
const APP_TIME_ZONE_OFFSET = '+07:00';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  timeZone: APP_TIME_ZONE,
});

const timeFormatter = new Intl.DateTimeFormat('ru-RU', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: APP_TIME_ZONE,
});

export function getDayKeyFromDate(startsAt) {
  const date = new Date(startsAt);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  const dateKey = dateFormatter.format(date);
  return days.find((day) => day.date === dateKey)?.key ?? null;
}

export function getTimeFromDate(startsAt) {
  const date = new Date(startsAt);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return timeFormatter.format(date);
}

export function mapSupabaseBookingToUiBooking(booking) {
  const day = getDayKeyFromDate(booking.starts_at);
  const time = getTimeFromDate(booking.starts_at);
  const owner = getProfileDisplayName(booking.profiles, 'Студент группы ФБИ-33');

  if (!day || !times.includes(time)) {
    return null;
  }

  return {
    id: booking.id,
    resourceId: booking.resource_id,
    userId: booking.user_id,
    ownerId: booking.user_id,
    day,
    time,
    title: booking.title,
    fullName: booking.profiles?.full_name?.trim() ?? '',
    displayName: booking.profiles?.display_name?.trim() ?? '',
    hasProfile: Boolean(booking.profiles),
    owner,
  };
}

function formatDateTimeWithOffset(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hours = String(date.getUTCHours()).padStart(2, '0');
  const minutes = String(date.getUTCMinutes()).padStart(2, '0');

  return `${year}-${month}-${day}T${hours}:${minutes}:00${APP_TIME_ZONE_OFFSET}`;
}

export function createBookingDateTimeRange(dayKey, time) {
  const day = days.find((item) => item.key === dayKey);

  if (!day || !times.includes(time)) {
    return null;
  }

  const [dayNumber, monthNumber] = day.date.split('.').map(Number);
  const [hours, minutes] = time.split(':').map(Number);
  const startsAtDate = new Date(Date.UTC(BOOKING_YEAR, monthNumber - 1, dayNumber, hours, minutes));
  const endsAtDate = new Date(startsAtDate.getTime() + BOOKING_DURATION_MINUTES * 60 * 1000);

  return {
    startsAt: formatDateTimeWithOffset(startsAtDate),
    endsAt: formatDateTimeWithOffset(endsAtDate),
  };
}
