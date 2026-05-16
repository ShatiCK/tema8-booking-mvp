import React from 'react';
import { Check, X } from 'lucide-react';
import { days, times } from '../../data/mockData';
import { findBookingForSlot } from '../../utils/bookingUtils';

export default function CalendarGrid({ bookings, resource, selectedSlot, onSelect }) {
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
            const booking = findBookingForSlot(bookings, resource.id, day.key, time);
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
