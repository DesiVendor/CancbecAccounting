# Canbec Accounting Services website

Marketing and booking site for Canbec Accounting Services Inc. (Vaudreuil-Dorion, Greater Montreal).

Built with Next.js (App Router), React and Tailwind CSS 4. Deploys to Vercel with no extra settings.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Home |
| `/services` | All services with prices, filterable by category |
| `/about` | Mission, values and who we help |
| `/book` | Pick a service, accept the booking policy, then book on Setmore |
| `/booking-policy` | Booking, cancellation, late arrival, documents, fees and privacy rules |
| `/contact` | Phone, email, address, hours and map |

## Editing content

Business details (phone, email, address, hours) and the service list with prices live in `lib/site.ts`.
Online booking uses the existing Setmore page at https://canbecaccounting.setmore.com (`BOOKING_URL`).

## Run locally

```bash
npm install
npm run dev
```
