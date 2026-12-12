# Supabase setup for Aura Wellness Studio

1. Create a Supabase project at https://supabase.com/dashboard.
2. Open SQL Editor and run `supabase/schema.sql`.
3. Copy `.env.example` to `.env`.
4. Add the Supabase Project URL and Publishable (anon) key to `.env`.
5. Restart the Vite server (`Ctrl+C`, then `npm run dev`).
6. Register a customer at `/register`.
7. To create an admin, register that account first, copy its UUID from Authentication > Users, then run:
   `update public.profiles set role='admin' where id='PASTE_UUID_HERE';`
8. Sign in at `/admin/login`.

Never put the Supabase service-role key in a Vite frontend application.

## Behaviour
- Service cards have an Add to Booking action.
- Selected service IDs are held in sessionStorage for the current browser tab and passed into the booking flow.
- Continue to booking requires customer login.
- My Bookings queries only the signed-in customer's rows; Row Level Security also enforces ownership.
- Admin role can see and update all booking rows.
- Previous localStorage demo bookings are not automatically migrated to Supabase.
