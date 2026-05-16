import { useEffect, useMemo, useState } from 'react';
import { cancelBooking as cancelBookingRequest, createBooking } from '../api/bookingsApi';
import { initialBookings, resources as mockResources, typeOptions } from '../data/mockData';
import { isSupabaseConfigured } from '../lib/supabaseClient';
import { createBookingDateTimeRange } from '../utils/bookingDateUtils';
import { filterResources, findBookingForSlot, findFirstFreeSlot } from '../utils/bookingUtils';
import { getProfileDisplayName } from '../utils/profileDisplay';
import useBookings from './useBookings';
import useResources from './useResources';

function getCreateBookingErrorMessage(error) {
  if (
    error?.code === '23P01' ||
    error?.message?.includes('bookings_no_active_overlap') ||
    error?.message?.includes('no_overlapping_bookings')
  ) {
    return 'Это время уже занято. Выберите другой слот.';
  }

  return error?.message ?? 'Не удалось создать бронь.';
}

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default function useBookingState(user, authLoading, profile) {
  const {
    resources,
    loading: resourcesLoading,
    error: resourcesError,
    refreshResources,
    addResource,
    toggleResourceStatus,
  } = useResources();
  const {
    bookings: loadedBookings,
    loading: bookingsLoading,
    error: bookingsError,
    refreshBookings,
  } = useBookings(user, authLoading);
  const [activeTab, setActiveTab] = useState('booking');
  const [typeFilter, setTypeFilter] = useState('Все');
  const [query, setQuery] = useState('');
  const [selectedResourceId, setSelectedResourceId] = useState(mockResources[0].id);
  const [selectedSlot, setSelectedSlot] = useState({ day: 'wed', time: '10:30' });
  const [bookings, setBookings] = useState(() => (isSupabaseConfigured ? [] : initialBookings));
  const [form, setForm] = useState({
    title: '',
    comment: '',
  });
  const [bookingError, setBookingError] = useState('');
  const [cancelBookingError, setCancelBookingError] = useState('');
  const currentUserId = user?.id ?? null;
  const bookingOwner = getProfileDisplayName(profile, 'Пользователь');

  const activeResources = useMemo(
    () => resources.filter((resource) => resource.is_active !== false),
    [resources],
  );
  const visibleResources = useMemo(
    () => filterResources(activeResources, typeFilter, query),
    [activeResources, typeFilter, query],
  );

  const selectedResource = useMemo(
    () => activeResources.find((item) => item.id === selectedResourceId) ?? activeResources[0] ?? mockResources[0],
    [activeResources, selectedResourceId],
  );
  const slotBooking = findBookingForSlot(bookings, selectedResource.id, selectedSlot.day, selectedSlot.time);
  const myBookings = user
    ? bookings.filter((booking) => booking.userId === user.id || booking.ownerId === user.id)
    : isSupabaseConfigured
      ? []
      : bookings.filter((booking) => booking.owner === bookingOwner);
  const occupiedToday = bookings.length;
  const activeBookingsCount = bookings.length;

  useEffect(() => {
    if (activeResources.length > 0 && !activeResources.some((resource) => resource.id === selectedResourceId)) {
      setSelectedResourceId(activeResources[0].id);
    }
  }, [activeResources, selectedResourceId]);

  useEffect(() => {
    setBookings(loadedBookings);
  }, [loadedBookings]);

  function selectResource(resourceId) {
    setSelectedResourceId(resourceId);
    const firstFreeSlot = findFirstFreeSlot(resourceId, bookings);
    if (firstFreeSlot) {
      setSelectedSlot(firstFreeSlot);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (slotBooking || !form.title.trim()) {
      return;
    }

    setBookingError('');

    const localBooking = {
      id: `b-${Date.now()}`,
      resourceId: selectedResource.id,
      day: selectedSlot.day,
      time: selectedSlot.time,
      title: form.title.trim(),
      owner: bookingOwner,
    };

    if (!isSupabaseConfigured) {
      setBookings((current) => [...current, localBooking]);
      setForm((current) => ({ ...current, title: '', comment: '' }));
      setActiveTab('mine');
      return;
    }

    if (!user) {
      setBookingError('Войдите в аккаунт, чтобы создать бронь.');
      return;
    }

    const dateTimeRange = createBookingDateTimeRange(selectedSlot.day, selectedSlot.time);

    if (!dateTimeRange) {
      setBookingError('Не удалось создать бронь.');
      return;
    }

    if (!uuidPattern.test(selectedResource.id)) {
      setBookingError('Не удалось определить ресурс. Обновите страницу и выберите ресурс заново.');
      return;
    }

    const { error } = await createBooking({
      resourceId: selectedResource.id,
      userId: user.id,
      title: form.title.trim(),
      purpose: form.comment.trim(),
      startsAt: dateTimeRange.startsAt,
      endsAt: dateTimeRange.endsAt,
    });

    if (error) {
      setBookingError(getCreateBookingErrorMessage(error));
      return;
    }

    const refreshed = await refreshBookings();
    if (refreshed?.data) {
      setBookings(refreshed.data);
    }
    setForm((current) => ({ ...current, title: '', comment: '' }));
    setActiveTab('mine');
  }

  async function cancelBooking(bookingId) {
    setCancelBookingError('');

    if (!isSupabaseConfigured) {
      setBookings((current) => current.filter((booking) => booking.id !== bookingId));
      return;
    }

    if (!user) {
      setCancelBookingError('Не удалось отменить бронь. Можно отменять только свои бронирования.');
      return;
    }

    const { error } = await cancelBookingRequest(bookingId);

    if (error) {
      setCancelBookingError('Не удалось отменить бронь. Можно отменять только свои бронирования.');
      return;
    }

    const refreshed = await refreshBookings();
    if (refreshed?.data) {
      setBookings(refreshed.data);
    }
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
    resources,
    form,
    setForm,
    bookingOwner,
    currentUserId,
    typeOptions,
    resourcesLoading,
    resourcesError,
    bookingsLoading,
    bookingsError,
    refreshResources,
    refreshBookings,
    bookingError,
    cancelBookingError,
    visibleResources,
    selectedResource,
    slotBooking,
    myBookings,
    occupiedToday,
    activeBookingsCount,
    addResource,
    toggleResourceStatus,
    selectResource,
    handleSubmit,
    cancelBooking,
  };
}
