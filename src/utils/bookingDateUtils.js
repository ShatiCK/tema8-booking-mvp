import { days, times } from '../data/mockData';

export const APP_TIME_ZONE = 'Asia/Novosibirsk';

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

  if (!day || !times.includes(time)) {
    return null;
  }

  return {
    id: booking.id,
    resourceId: booking.resource_id,
    day,
    time,
    title: booking.title,
    owner: booking.user_id ?? 'Пользователь',
  };
}
