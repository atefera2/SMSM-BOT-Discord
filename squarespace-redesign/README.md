# stmarystmoses.com: clean maroon and gold redesign

A minimal, Apple-style redesign of the parish's Squarespace site. It uses the photos already on the site, keeps the existing maroon and gold, and gives every page the same look.

| File | What it is | Where it goes |
|---|---|---|
| `preview/` | The finished look, every page, with motion. Built from the live site's own text and photos. | Nowhere. It's the blueprint. |
| `smsm-custom.css` | Site-wide styling: type, buttons, menus, dropdown, images, scroll reveals | **Custom CSS**: replace what's there (any plan) |
| `smsm-footer-injection.html` | Fade-up reveals in every browser, plus a frosted header on scroll | **Code Injection → Footer** (Core/Business plan or higher) |

**Tested on the live site.** I injected both files into stmarystmoses.com in a headless browser. Results:
- The dropdown becomes a frosted panel.
- Fonts switch to Inter, or San Francisco on Apple devices.
- Blocks fade up as you scroll.
- No script errors.

Custom CSS applies to **every page at once**, so subpages match automatically. The rest is a few settings and some light re-layout of each page.

---

## What the site uses today (from the live site)

| | Today | Redesign |
|---|---|---|
| Maroon | `#800000` (buttons), `#5C0000` (hover) | Same |
| Gold | `#C5972C` (accents, footer buttons) | Same |
| Site Styles palette | Navy `#253552` accent, charcoal | Maroon / gold / white / black |
| Fonts | Alice (headings), Work Sans (body) | Inter, or San Francisco on Apple devices; Alice kept for scripture quotes |
| H2s | Gold underline | No underline, bigger and tighter |
| Template | Squarespace 7.1, Fluid Engine | Same; nothing to migrate |

## Step 1: Site Styles (no code)

**Website → Site Styles (paintbrush) → Colors → Edit palette**

| Slot | Colour | Hex |
|---|---|---|
| Lightest | Apple off-white | `#FBFBFD` |
| Light | Warm parchment | `#F5F1E8` |
| Accent | Gold | `#C5972C` |
| Dark | Maroon | `#800000` |
| Darkest | Near-black | `#1D1D1F` |

This replaces today's navy accent. That's why headings like "Join Us" currently show up dark blue.

**Fonts:** Headings **Inter**, weight 600. Body **Inter**, 400. Squarespace's Inter is the fallback; Apple devices automatically get San Francisco from the CSS.

**Buttons:** Shape **Pill**.

**Animations:** **None** if you install the Step 3 script. Otherwise **Fade**, **Slow**.

**Page names:** In the Pages panel, rename the pages in sentence case, because the menu shows names exactly as typed:
- "I'M NEW" → "I'm new"
- "WHO WE ARE" → "Who we are"
- "CALENDAR" → "Calendar"
- "GIVING" → "Giving"

## Step 2: Custom CSS (any plan)

**Website → Pages → Custom Code → Custom CSS.** Select everything that's there now and replace it with all of `smsm-custom.css`. The old maroon-button and gold rules are already built in, so nothing is lost.

## Step 3: Code Injection (optional, Core/Business plan or higher)

**Website → Pages → Custom Code → Code Injection → Footer.** Paste in all of `smsm-footer-injection.html`. It switches itself off inside the editor and for visitors who have "reduce motion" turned on.

## Step 4: Re-lay out each page to match the preview

Open the preview next to the editor and rebuild each page with the same photos. They're already in the site's image library.

| Preview page | Live page | Layout in Fluid Engine |
|---|---|---|
| Home | `/` | **Hero:**<br>• full-bleed sanctuary photo, section theme Dark<br>• centered H1 in white<br>• 2 buttons<br>• delete the translucent white box behind the hero text<br><br>**Then, top to bottom:**<br>• one big intro sentence<br>• "Every Sunday 8:30 AM" next to the liturgy photo<br>• "Throughout the week": a List section in Carousel layout, using the 4 weekday services with photos<br>• a black statement section<br>• the Holy Family painting, full width<br>• 3 shepherd portraits<br>• Festival section, theme Accent (gold)<br>• the 4 social cards |
| I'm new | `/im-n` | Title and lead centered; wide interior photo; 3 columns (Liturgy, After the liturgy, Sunday School), each with a photo; location band with the aerial photo |
| A brief history | `/a-brief-history-of-smsm` | Aerial photo; 4-step timeline (2003, 2008, 2008, 2018); the history text in one narrow column |
| Our faith | `/our-faith` | Holy Family painting; Coptic cross with caption; button to the full article |
| The Coptic Church | `/our-vision` | Narrow reading column. The 12 sections become H2s in sentence case, without "I.", "II." |
| Our church saints | `/our-church-saints` | Icons photo; St. Mary and St. Moses as two chapters; feast names as H3s; scripture as Quote blocks |
| Our church priest | `/the-coptic-diocese-of-ny-ne` | Text left, Fr. Mark's portrait right; links to the Bishop and Pope pages |
| H.G. Bishop David | `/the-coptic-pope` | Same layout as the priest page |
| H.H. Pope Tawadros II | `/the-coptic-church` | Same layout as the priest page |
| Calendar | `/calendar` | Announcements image in a card; the weekly service list; keep the Google Calendar embed |
| Giving | `/donate` | Dark candles photo with the 2 Corinthians quote; two cards: Zelle (with QR code) and PayPal |
| Contact | `/contact` | Form on the left; address, email, directions and the Colossians quote on the right |
| Resources | `/meditations` | Coptic Reader and liturgy map cards; the storm image and meditation |

### Rules that make it read as Apple
- One idea per section: a headline, a line or two, at most two buttons.
- Short headlines. A period at the end is fine ("Every Sunday.").
- Generous empty space. Don't fill gaps.
- Only maroon, gold, white and black. Let the photos carry the rest of the colour.
- Photos in rounded corners (the CSS does this), large, one per section.

## Things on the current site worth fixing while you're in there

- **Page URLs don't match their titles.** Rename the slugs, then add redirects under **Settings → Developer tools → URL mappings** so old links still work:
  - `/the-coptic-diocese-of-ny-ne` is the priest page; suggested new slug `/our-priest`
  - `/the-coptic-pope` is the diocese page; suggested `/our-bishop`
  - `/the-coptic-church` is the Pope page; suggested `/our-pope`
  - `/our-vision` is the Coptic Church article; suggested `/the-coptic-church`
- **The Pope's visit has two dates.** The history page says September 2, 2018; the Pope page says September 17, 2018. The preview just says "September 2018".
- **Icon Frames store:** frames B, C and D are listed at $0.00.
- **Old pages still live:** "13th Annual Egyptian Festival Survey" (the festival is now on its 17th), the High School hub (points thermometer last updated 2022), "Excuse our dust" and an empty "Past events" page. Hide or update them.
- **Announcements are posted as an image.** Plain text would be readable by search engines and screen readers, and easier to update.
- The preview's festival hours and menu come from the festival's own ops config in this repo. Double-check them against the next festival before publishing.

## What Squarespace can't do natively

**"Pinned" scroll scenes**, where a section freezes while content plays through it, need heavier custom code and are fragile in the editor. Everything else in the preview is either built in or covered by this CSS and script:
- page crossfades
- the frosted header
- fade-up reveals
- hover zooms
- the carousel
- the dropdown
