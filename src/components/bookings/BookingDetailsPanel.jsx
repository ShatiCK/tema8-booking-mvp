import { Settings2 } from 'lucide-react';
import BookingForm from './BookingForm';

export default function BookingDetailsPanel({
  selectedResource,
  selectedSlot,
  form,
  setForm,
  bookingOwner,
  currentUserId,
  handleSubmit,
  slotBooking,
  bookingError,
}) {
  return (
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
        bookingOwner={bookingOwner}
        currentUserId={currentUserId}
        onChange={setForm}
        onSubmit={handleSubmit}
        error={bookingError}
      />
    </section>
  );
}
