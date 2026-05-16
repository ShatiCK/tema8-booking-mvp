-- Allows authenticated users to see active bookings in the calendar,
-- while existing policies still limit booking management to owners and admins.
create policy "Authenticated users can view active bookings"
on public.bookings
for select
to authenticated
using (status = 'active');
