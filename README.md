# Canbec Accounting Services website

Marketing and booking site for Canbec Accounting Services Inc. (Vaudreuil-Dorion, Greater Montreal).

Live at https://www.canbecaccounting.com (the bare domain canbecaccounting.com redirects there).

Built with Next.js (App Router), React and Tailwind CSS 4. Deploys to Vercel with no extra settings.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home |
| `/services` | All services with prices, filterable by category |
| `/about` | Mission, values and who we help |
| `/book` | Online booking: service, date and time, details, confirmation |
| `/book/manage` | Clients look up or cancel a booking with their reference and email |
| `/admin` | Staff list of appointments, with cancel (password protected) |
| `/booking-policy` | Booking, cancellation, late arrival, documents, fees and privacy rules |
| `/contact` | Phone, email, address, hours and map |

## Editing content

Business details (phone, email, address, hours) and the service list with prices live in `lib/site.ts`.
Booking rules (hours, 30-minute grid, 2-hour lead time, 60-day window) live in `lib/booking.ts`
and are enforced again in the database.

## Booking database

Bookings are stored in Supabase (Postgres). `supabase/migrations/0001_canbec_booking.sql` creates a private
`canbec` schema and the `canbec_*` functions the site calls. The database blocks overlapping
appointments, checks business hours and validates every field, so the rules hold even if the API
is called directly.

Environment variables (Vercel → Project → Settings → Environment Variables):

| Name | Value |
| --- | --- |
| `SUPABASE_URL` | The project URL, e.g. `https://xxxx.supabase.co` |
| `SUPABASE_KEY` | The project's publishable (anon) key. Used only on the server. |

Set the staff password for `/admin` once in the Supabase SQL editor:

```sql
insert into canbec.settings (key, value)
values ('admin_password_hash', extensions.crypt('choose-a-strong-password', extensions.gen_salt('bf')))
on conflict (key) do update set value = excluded.value;
```

Without these variables, `npm run dev` uses an in-memory store (staff password `dev`), and production
shows a "call us to book" message instead of taking bookings.

## Analytics

Google Tag Manager container `GTM-ML25ZMH3` loads on every page (`components/Analytics.tsx`).
Set up Google Analytics 4 inside GTM. The booking flow also pushes these events to the data layer:

| Event | When | Fields |
| --- | --- | --- |
| `booking_service_selected` | A service is picked on `/book` | `service`, `value`, `currency` |
| `booking_confirmed` | A booking succeeds | `service`, `service_name`, `value`, `currency` |

No names, emails or phone numbers are sent.

## Run locally

```bash
npm install
npm run dev
```
