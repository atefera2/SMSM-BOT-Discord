# stmarystmoses.com: clean maroon and gold redesign

A minimal, clean redesign of the parish's Squarespace site. It uses the photos already on the site, keeps the existing maroon and gold, and gives every page the same look.

| File | What it is | Where it goes |
|---|---|---|
| `install-kit/index.html` | **Start here.** Click-by-click install guide with copy buttons for the code and download buttons for the files | Open it in a browser next to Squarespace |
| `preview/` | The finished look, every page, with motion. Built from the live site's own text and photos. | Nowhere. It's the blueprint. |
| `smsm-custom.css` | Site-wide styling: type, buttons, menus, dropdown, images, scroll reveals | **Custom CSS**: replace what's there (any plan) |
| `smsm-footer-injection.html` | Fade-up reveals in every browser, plus a frosted header on scroll | **Code Injection → Footer** (Core/Business plan or higher) |
| `preview/files/zelle-giving-guide.pdf` | One-page printable Zelle guide | Upload to the Giving page (see *Giving page* below) |
| `preview/files/zelle-guide-qr.png` / `.svg` | QR code that opens the guide | Bulletins, flyers, posters, the Giving page |

**Tested on the live site.** I injected both files into stmarystmoses.com in a headless browser. Results:
- The dropdown becomes a frosted panel.
- Headings and body text switch to Work Sans.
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
| Fonts | Alice (headings), Work Sans (body) | Work Sans for headings and body; Alice kept for scripture quotes |
| H2s | Gold underline | No underline, bigger and tighter |
| Template | Squarespace 7.1, Fluid Engine | Same; nothing to migrate |

## Step 1: Site Styles (no code)

**Website → Site Styles (paintbrush) → Colors → Edit palette**

| Slot | Colour | Hex |
|---|---|---|
| Lightest | Soft off-white | `#FBFBFD` |
| Light | Warm parchment | `#F5F1E8` |
| Accent | Gold | `#C5972C` |
| Dark | Maroon | `#800000` |
| Darkest | Near-black | `#1D1D1F` |

This replaces today's navy accent. That's why headings like "Join Us" currently show up dark blue.

**Fonts:** Headings **Work Sans**, weight 500 (Medium). Body **Work Sans**, 400. Work Sans is already the site's body font, so only the heading font changes (from Alice). The CSS also sets Work Sans, so it stays consistent even if a setting is missed. Alice stays for scripture quotes.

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

## Page skin: make the live pages look like the preview with code (no manual re-layout)

Instead of rebuilding every page by hand (Step 4), a script can redraw the main pages in the preview's design, using the site's own photos and text.

| File | Where it goes |
|---|---|
| `smsm-header-injection.html` | **Code Injection → Header.** Hides the old layout for a moment so it never flashes. |
| `smsm-footer-injection.html` | **Code Injection → Footer**, replacing what's there. This is the skin (about 160 KB) plus the original motion script. |
| `smsm-footer-loader.html` | Use **instead of** the big footer file only if Squarespace refuses it. Loads `smsm-skin.js` from this repo through jsDelivr. |

How it behaves:
- Runs on the 13 main pages, matched by Squarespace page id (so renaming a page's address doesn't break it). Every other page keeps its normal layout.
- The Contact form and the Google Calendar on the live pages are moved into the new layout, so they keep working. The weekly announcements image is read from the live Calendar page, so a new image each week shows up by itself.
- Never runs in the Squarespace editor. Add `?noskin` to any address to see the plain Squarespace page.
- If anything fails, it removes itself and the normal page shows.
- To undo it all, empty the Header and Footer code injection boxes.
- The Giving page hides the PDF guide and QR column until `/s/zelle-giving-guide.pdf` exists on the site (see *Giving page* below).
- Text comes from `preview/content.json`, so edits to wording go there (or in `preview/index.html`), then run `python3 skin/build.py` to rebuild the files above. If a page's address changes, update `PAGES_LIVE` in `skin/runtime.js` and rebuild.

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
| Giving | `/donate` | Dark candles photo with the 2 Corinthians quote; two cards: Zelle and PayPal. Below them, the 5 Zelle steps next to the PDF guide and its QR code. See *Giving page* below. |
| Contact | `/contact` | Form on the left; address, email, directions and the Colossians quote on the right |
| Resources | `/meditations` | Coptic Reader and liturgy map cards; the storm image and meditation |

### Giving page
The Zelle payment QR code is gone. In its place is a QR code that opens the printable Zelle guide. Set it up in this order, because **the QR code only works once the PDF is on the site under this exact name**.

1. **Upload the PDF.** On `/donate`, add a Button block labelled **Open PDF**. In its link settings choose **File → Upload file**, and upload `zelle-giving-guide.pdf` without renaming it. Turn on *Open in new tab*.
   - Squarespace serves it at `https://www.stmarystmoses.com/s/zelle-giving-guide.pdf`, which is the address the QR code holds.
   - Open that address on your phone to confirm, then scan the QR code to check it lands on the same file.
2. **Remove the old Zelle QR image** from the Zelle section. Keep the **Give with Zelle** button (it opens Zelle on phones) and the line *Zelle to: stmarymoses@yahoo.com*.
3. **Add the steps** as a Text block with a numbered list:
   1. **Open your bank's app** and choose Zelle, often under "Pay & Transfer" or "Send money."
   2. **Add the church as a recipient** using the email **stmarymoses@yahoo.com**.
   3. **Check the name.** Before you send, make sure it reads **COPTIC CHURCH OF ST MARY AND ST MOSES**.
   4. **Enter the amount** and add a memo saying what it's for, such as *Tithe*, *Chapel renovation* or *Offering*.
   5. **Send.** Your bank emails a confirmation. Keep it for your records.

   Then a small line underneath: *Zelle payments can't be cancelled once sent, so double-check the name and amount.*
4. **Add the guide QR code.** Put `zelle-guide-qr.png` in an Image block next to the Open PDF button, captioned *Scan to open the guide*.
5. **For print,** use `zelle-guide-qr.svg`. It scales to any size without blurring. Keep it at least 2 cm (¾ in) wide, with the white border around it.

The copy button and the turning PDF preview in `preview/` are web touches the concept page shows. On Squarespace, a plain button and image do the same job.

If the PDF ever changes, upload the new one **with the same file name** so the printed QR codes keep working. If Squarespace gives it a different address, the QR code needs regenerating.

### Rules that keep it clean and minimal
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
