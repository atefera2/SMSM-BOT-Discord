# SMSM church app

The St. Mary & St. Moses app for iPhone and Android: sermons, youth topics, the
calendar, giving and a contact form. It uses the same maroon, gold and Work Sans
as the website redesign in `../squarespace-redesign`.

Built with Expo (React Native) and expo-router. The plan and launch guide is the
Claude Doc "SMSM church app: plan and launch guide".

## The tabs

| Tab | What it shows | Where it comes from |
| --- | --- | --- |
| Home | Live-stream button, next service, this week's youth topic, announcements, contact | `announcements` table, `constants/church.ts` |
| Sermons | Latest videos, search, in-app player | The church's YouTube channel feed (no key needed) |
| Youth | This week's topic with reading and questions, past topics | `youth_topics` table |
| Calendar | The next 60 days, grouped by day; "Add to my calendar" | The church's public Google Calendar; falls back to the weekly schedule |
| Give | Zelle steps, copy email, open Zelle, printable guide, PayPal | `constants/church.ts` |
| Contact (from Home) | Festival or general inquiry form | Saves to the `inquiries` table; opens an email if the database isn't set up |

Until the database is connected, Home and Youth show preview content from
`lib/preview.ts` and say so on screen.

## Run it

```sh
npm install
npx expo start          # then scan the QR code with Expo Go, or press i / a / w
npm run typecheck
npm run lint
```

## Connect the database (once, about 15 minutes)

1. Make a free project at supabase.com. Name it "SMSM app".
2. Dashboard → SQL Editor → New query. Paste all of `supabase/schema.sql` and press Run.
   It's safe to run again later.
3. Project Settings → API. Copy `.env.example` to `.env` and fill in the
   Project URL and the `anon` `public` key. **Never use the `service_role` key in the app.**
4. Restart `npx expo start`. The "Preview content" notes go away.

For store builds, add the same two values as EAS environment variables
(`eas env:create`) instead of shipping a `.env` file.

The old Supabase project from February showed its anon key in a screenshot.
Make a fresh key (Project Settings → API → regenerate) or start a new project.

## How the tech team updates the app

No code and no app update needed. Everything below goes live the next time
someone opens the tab or pulls down to refresh.

- **Announcement:** Supabase → Table Editor → `announcements` → Insert row. Fill in title
  and body. Set `expires_on` to have it drop off on its own.
- **Youth topic:** `youth_topics` → Insert row. Fill in `meeting_date` (the Thursday),
  title, reading, the verse, a short summary and questions. Tick `published` when it's
  ready; unpublished rows stay hidden.
- **Sermons:** upload to YouTube as usual. They appear on their own.
- **Events:** add them to the church Google Calendar, the same one the website uses.
- **Inquiries:** `inquiries` table. Tick `handled` once someone has replied.
- **Service times, Zelle details, address:** `constants/church.ts`. These need an app
  update, so change them only when they really change.

Give each tech-team member their own Supabase login (Organization → Members).
Don't share one password.

## Files

```
app/                 screens (expo-router: the file path is the route)
  (tabs)/            Home, Sermons, Youth, Calendar, Give
  sermon/[id].tsx    the video player
  contact.tsx        the inquiry form
components/ui.tsx    titles, cards, buttons, chips, fields: the look in one place
constants/theme.ts   colours, fonts, corner radii
constants/church.ts  church facts, links, weekly schedule
lib/                 YouTube feed, calendar (iCal) reader, Supabase, preview content
supabase/schema.sql  tables and access rules
```

## Before the stores

- [ ] A high-resolution logo (1024 px or larger, ideally vector). The current icon is
      built from the website's 300 px logo and looks soft on large screens.
- [ ] Apple Developer account in the church's name (needs a D-U-N-S number) and a
      Google Play developer account.
- [ ] `eas build` for both platforms, TestFlight and Play internal testing with the
      tech team and youth servants.
- [ ] Store listing: screenshots, description, privacy details (the app collects only
      what people type into the contact form).

## Next

- Push notifications for announcements and "Liturgy is live".
- Festival inquiries posted to the festival Discord (a Supabase webhook into the bot).
- A simple admin screen so servants can post youth topics from their phones.
