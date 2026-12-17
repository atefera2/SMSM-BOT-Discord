# Handoff: SMSM website redesign and church app

This file lets a Claude Code session on the Mac pick up where a cloud session left off
on Thursday, December 17, 2026. Start the local session from the repo folder and say:

> Read HANDOFF.md and continue from "What's left".

Everything referred to here is on the branch `claude/dreamy-rubin-3rrpoi`.

---

## Get it running on the Mac

```sh
git clone https://github.com/atefera2/SMSM-BOT-Discord.git
cd SMSM-BOT-Discord
git checkout claude/dreamy-rubin-3rrpoi
claude
```

If the folder already exists: `cd SMSM-BOT-Discord && git fetch origin && git checkout claude/dreamy-rubin-3rrpoi && git pull`.

**Browser access.** Squarespace has no API for any of this, so every remaining website change
is made in the Squarespace editor. For Claude to click there, connect Claude Code to Chrome
(the Claude in Chrome extension; in Claude Code run `/chrome`, or start it with `claude --chrome`).
Log in to Squarespace in that Chrome first. Without it, Claude gives click-by-click steps
and checks the live site after each save.

---

## Where things stand

### Website (stmarystmoses.com, Squarespace 7.1, Fluid Engine)

| Step | Status | How it was checked |
|---|---|---|
| Custom CSS replaced with `squarespace-redesign/smsm-custom.css` | **Live** | Live `custom.css` contains the `smsm` rules; headings and body render in Work Sans 500/400; buttons are pill-shaped; no sideways scroll on a 390 px phone |
| Footer Code Injection (`smsm-footer-injection.html`) | **Live** | Home page HTML contains the script (`smsm-scrolled`) |
| Site Styles: palette, fonts, buttons, animations | **Was in progress** (Claude in Chrome) | Not yet confirmed. Before it, the home hero headline was navy `rgb(37, 53, 81)`; after, it should be dark, not navy |
| Menu names in sentence case | **Partly done** | "WHO WE ARE" is still in capitals: it's a folder, so its own title needs changing too |
| Giving page: PDF guide, QR code, five Zelle steps | **Not done** | `https://www.stmarystmoses.com/s/zelle-giving-guide.pdf` returned 404 |
| Each page re-laid out to match the preview | **Not started** | |

### Church app (`church-app/`)
Built and pushed:
- Expo SDK 58, expo-router
- tabs: Home, Sermons, Youth, Calendar, Give, plus a Contact form
- maroon theme, light and dark

Passed:
- typecheck and lint
- parser tests (YouTube feed, calendar)
- database rules tested in a real Postgres
- the web build, checked at phone size

**Never run on a real phone.** The YouTube player and live sermon feed are untested, because YouTube was blocked in the cloud sandbox.

---

## What's left (in order)

1. **Confirm Site Styles.**
   - Palette, lightest to darkest: `#FBFBFD`, `#F5F1E8`, `#C5972C` (accent), `#800000`, `#1D1D1F`.
   - Headings Work Sans 500; paragraphs Work Sans 400.
   - Buttons Pill; Animations None.
   - Check the live home page: hero headline no longer navy.
2. **Fix the menu names.** "WHO WE ARE" → "Who we are" (folder title). Check "I'm new", "Calendar", "Giving".
3. **Giving page** (`/donate`). Full steps are in `squarespace-redesign/README.md` under *Giving page*, and in Part 6 of the install guide.
   - Upload `squarespace-redesign/preview/files/zelle-giving-guide.pdf` **without renaming it**, through a Button block's Link → File → Upload. Label the button "Open the Zelle guide (PDF)".
   - Delete the old Zelle payment QR image. Keep the "Give with Zelle" button and the Zelle email line.
   - Add `zelle-guide-qr.png` as an Image block, captioned "Scan to open the guide".
   - Add the five Zelle steps as a numbered Text block.
   - Check: `curl -sI https://www.stmarystmoses.com/s/zelle-giving-guide.pdf` should return 200.
   - If Squarespace stored the PDF under another address, regenerate the QR code for it with Python `qrcode`: maroon `#800000`, error correction H, a 1960 px PNG plus an SVG drawn as a white rect and a maroon path. Check that it decodes with `zxingcpp`.
4. **Re-lay out each page.** Follow `squarespace-redesign/preview/index.html`, using the table in `squarespace-redesign/README.md` (Step 4). Work on a duplicated page kept in "Not Linked", then swap it in.
5. **Site cleanup** (README, "Things on the current site worth fixing").
   - **Fix mismatched slugs.** Add redirects under Settings → Developer tools → URL mappings:
     - `/the-coptic-diocese-of-ny-ne` (priest page) → `/our-priest`
     - `/the-coptic-pope` (bishop page) → `/our-bishop`
     - `/the-coptic-church` (Pope page) → `/our-pope`
     - `/our-vision` (Coptic Church article) → `/the-coptic-church`
   - **Resolve the Pope visit date.** The site gives both Sep 2 and Sep 17, 2018.
   - **Fix the store.** Icon frames B, C and D are listed at $0.00.
   - **Hide or update stale pages:**
     - 13th festival survey
     - 2022 high-school hub
     - "Excuse our dust"
     - empty "Past events"
   - **Make announcements text.** They're currently posted as an image; real text would be readable by search engines and screen readers.
6. **App next steps** (see `church-app/README.md`).
   - Create a Supabase project and run `church-app/supabase/schema.sql`.
   - Put the URL and anon key in `church-app/.env` (template: `.env.example`).
   - The old February project's anon key was exposed in a screenshot: use a new key or a new project.
   - Run on a phone: `cd church-app && npm install && npx expo start`, then scan the QR code with Expo Go.
   - Get a high-resolution logo (1024 px or larger) before the App Store / Play builds. The current icon comes from a 300 px logo.

---

## Things to know (learned the hard way)

- **Squarespace compiles Custom CSS with LESS 1.3.3** (it says so at the top of the served `custom.css`).
  - Plain CSS that LESS reads as a function call fails to save, with red errors under the editor.
  - Example: `saturate(180%)` is a LESS colour function needing two arguments.
  - Fix: wrap the value as `~"saturate(180%) blur(20px)"`. It compiles back to plain CSS.
  - Check any new CSS for this before pasting.
- **Where the live CSS is.** The site's custom CSS is served at
  `https://static1.squarespace.com/static/custom-css/6749b9d9d7004928894ef854/6749c053c6201d6dd41e0021/<n>/custom.css`
  (the number changes with each save). The home page HTML links to it.
- **Menu locations (7.1):**
  - Website → Pages panel → scroll to the bottom → Custom Code → Custom CSS / Code Injection.
  - Site Styles is the paintbrush icon after clicking Edit on a page.
- **The PDF file name matters.** Every printed QR code points to `https://www.stmarystmoses.com/s/zelle-giving-guide.pdf`. Upload replacements under the same file name.
- **The footer script does nothing inside the editor** (`window.top !== window.self`). Check effects on the live site.
- **Giving page facts (verified):** Zelle email `stmarymoses@yahoo.com`; payee name `COPTIC CHURCH OF ST MARY AND ST MOSES`. The giving page lives at `/donate`; `/giving` doesn't exist.
- **Brand:**
  - maroon `#800000` (hover `#5C0000`), gold `#C5972C` (light `#E3C179`, dark `#8A6514`)
  - ink `#1D1D1F`, background `#FBFBFD`, parchment `#F5F1E8`
  - font: Work Sans (headings 500, body 400); Alice only for scripture

## Useful links

- **Install guide**, click by click, with copy buttons: https://claude.ai/artifact/FMBCxoXrKmg5YngE2fUqoY (source: `squarespace-redesign/install-kit/index.html`)
- **Website design preview**, every page: https://claude.ai/artifact/RHNKdP4uUW2V53DFBBn9gK (source: `squarespace-redesign/preview/index.html`)
- **App plan and launch guide** (Claude Doc): https://claude.ai/artifact/2qSEgGwBopuz7SPQUvnXPW
- **Daily site check:** a scheduled task named "Daily stmarystmoses.com check", every day at 6:59 AM Eastern.
  - It checks that pages load, links and images work, the Giving page details and PDF, and how far the redesign has rolled out.
  - It runs in the cloud, not on the Mac.

## Files

```
squarespace-redesign/
  smsm-custom.css            Custom CSS (live)
  smsm-footer-injection.html Footer code injection (live)
  install-kit/index.html     click-by-click install guide
  preview/                   the full design, every page; files/ has the PDF and QR codes
  README.md                  page-by-page layout table, Giving page steps, cleanup list
church-app/                  Expo app; README.md has setup and the tech-team guide
```

## Rules for whoever continues

- Work on the branch `claude/dreamy-rubin-3rrpoi`. Don't open a pull request unless asked.
- **Before changing Custom CSS:** copy the current CSS into a backup first, then change it.
- **After every Squarespace save:** check the live site.
- Keep it minimal: maroon, gold, white and black only; Work Sans; one idea per section.
