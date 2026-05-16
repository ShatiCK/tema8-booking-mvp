import { useEffect } from 'react';
import AuthPanel from './components/auth/AuthPanel';
import AdminPage from './components/admin/AdminPage';
import BookingDetailsPanel from './components/bookings/BookingDetailsPanel';
import MyBookings from './components/bookings/MyBookings';
import CalendarPanel from './components/calendar/CalendarPanel';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import ResourcePanel from './components/resources/ResourcePanel';
import useAdminBookings from './hooks/useAdminBookings';
import useAuth from './hooks/useAuth';
import useBookingState from './hooks/useBookingState';
import useProfile from './hooks/useProfile';

export default function App() {
  const auth = useAuth();
  const profile = useProfile(auth.user);
  const adminBookingsState = useAdminBookings(profile.isAdmin);
  const {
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
    visibleResources,
    selectedResource,
    slotBooking,
    myBookings,
    occupiedToday,
    activeBookingsCount,
    addResource,
    toggleResourceStatus,
    refreshResources,
    refreshBookings,
    bookingError,
    cancelBookingError,
    resourcesLoading,
    resourcesError,
    selectResource,
    handleSubmit,
    cancelBooking,
  } = useBookingState(auth.user, auth.loading, profile.profile);

  useEffect(() => {
    if (activeTab === 'admin') {
      adminBookingsState.refreshAdminBookings();
    }
  }, [activeTab, adminBookingsState.refreshAdminBookings]);

  return (
    <main className="app-shell">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        occupiedToday={occupiedToday}
        isAdmin={profile.isAdmin}
      />

      <section className="workspace">
        <Topbar activeBookingsCount={activeBookingsCount} />
        <AuthPanel
          user={auth.user}
          profile={profile.profile}
          loading={auth.loading || profile.loading}
          error={auth.error}
          profileError={profile.error}
          onSignIn={auth.signIn}
          onSignUp={auth.signUp}
          onSignOut={auth.signOut}
          onUpdateProfile={profile.updateProfile}
        />

        {activeTab === 'admin' ? (
          <AdminPage
            resources={resources}
            resourcesLoading={resourcesLoading}
            resourcesError={resourcesError}
            onRefreshResources={refreshResources}
            onCreateResource={addResource}
            onToggleResourceStatus={toggleResourceStatus}
            adminBookings={adminBookingsState.adminBookings}
            adminBookingsLoading={adminBookingsState.loading}
            adminBookingsError={adminBookingsState.error}
            onRefreshAdminBookings={adminBookingsState.refreshAdminBookings}
            onRefreshBookings={refreshBookings}
            onCancelAdminBooking={adminBookingsState.cancelAdminBooking}
          />
        ) : activeTab === 'booking' ? (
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

            <CalendarPanel
              selectedResource={selectedResource}
              bookings={bookings}
              selectedSlot={selectedSlot}
              setSelectedSlot={setSelectedSlot}
            />

            <BookingDetailsPanel
              selectedResource={selectedResource}
              selectedSlot={selectedSlot}
              form={form}
              setForm={setForm}
              bookingOwner={bookingOwner}
              currentUserId={currentUserId}
              handleSubmit={handleSubmit}
              slotBooking={slotBooking}
              bookingError={bookingError}
            />
          </div>
        ) : (
          <MyBookings
            bookings={myBookings}
            allBookings={bookings}
            owner={bookingOwner}
            onCancel={cancelBooking}
            cancelError={cancelBookingError}
          />
        )}
      </section>
    </main>
  );
}
