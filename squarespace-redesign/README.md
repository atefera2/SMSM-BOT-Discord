# stmarystmoses.com: minimal red and gold redesign for Squarespace

**Yes, this works on Squarespace.** About 80% of the look comes from Squarespace's own settings. Custom CSS adds the Apple-style polish, and it works on every plan. One small optional script adds the last bit of motion, and it needs a plan with Code Injection.

| File | What it is | Where it goes |
|---|---|---|
| `preview.html` | Concept of the finished site, with the motion working. Open it in a browser. | Nowhere. It's the target look. |
| `smsm-custom.css` | Type, frosted header, pill buttons, soft image corners, hover zooms, CSS-only scroll reveals | **Custom CSS** (any plan) |
| `smsm-footer-injection.html` | Fade-up reveals in every browser, plus the frosted header on scroll | **Code Injection → Footer** (Core/Business plan or higher) |

> Written for **Squarespace 7.1**, the version on almost every site built since 2020. You can tell it's 7.1 if pages are edited by dragging blocks on a grid ("Fluid Engine"). On 7.0, Site Styles is laid out differently, but most of the CSS still applies.

---

## Step 1: Site Styles (no code, about 15 minutes)

Open **Website → Site Styles** (the paintbrush).

**Colors → Edit palette**

| Slot | Colour | Hex |
|---|---|---|
| Lightest | Apple off-white | `#FBFBFD` |
| Light | Warm parchment | `#F5F1E8` |
| Accent | Gold | `#C9A24F` |
| Dark | Crimson | `#8F1D24` |
| Darkest | Near-black | `#1D1D1F` |

If the current site already has an exact red and gold, keep those hex codes in the Accent and Dark slots. Then change the same two values at the top of `smsm-custom.css`.

**Section themes.** Give each section one theme so the page alternates calmly:
- Hero: **Dark** (crimson)
- Service times, Our story, Give: **Lightest**
- Parish life: **Light**
- Festival: **Accent** (gold)
- One statement section: **Darkest** (black), with a single large sentence and nothing else

**Fonts.** Headings: **Inter**, weight 600. Body: **Inter**, 400. Paragraph sizes about 1.1rem; heading 1 about 4.4rem on desktop. The CSS also swaps in Apple's San Francisco on iPhones and Macs automatically.

**Buttons.** Shape: **Pill**. Primary: fill with the Accent or Dark colour.

**Spacing.** Section padding: **Large**. Max page width about 1120px.

**Animations.** If you install the Step 3 script, set this to **None** (the script replaces it). If you don't, choose **Fade** at **Slow**: it's the closest built-in match.

## Step 2: Custom CSS (any plan)

1. Go to **Website → Pages → scroll down → Custom Code → Custom CSS** (older dashboards: **Design → Custom CSS**).
2. Paste in the whole of `smsm-custom.css` and click **Save**.

This adds:
- tighter, Apple-like headings
- pill buttons that lift on hover and press in when tapped
- rounded image corners with a slow zoom on hover
- more breathing room between sections
- a staggered fade-in for the mobile menu
- scroll reveals in Chrome, Edge and Safari 26+

## Step 3: Code Injection (optional, Core/Business plan or higher)

1. Go to **Website → Pages → Custom Code → Code Injection**.
2. Paste in the whole of `smsm-footer-injection.html` under **Footer**, then **Save**.

This adds:
- fade-up reveals in **every** browser, staggered within each section
- the frosted-glass header that appears once you scroll past the first section

It switches itself off inside the editor and for visitors who have "reduce motion" turned on.

## Step 4: Rebuild the home page around the concept

Use `preview.html` as the blueprint. Every section maps to standard Squarespace blocks.

| Concept section | Squarespace build |
|---|---|
| Hero: big headline, 2 buttons, church image | Section, theme Dark. Text block (Heading 1) + 2 Button blocks + Image block (a real photo of the church, ideally shot at dusk with lit windows) |
| Service times with large "8:30 AM" | Text block (Heading 1 for "8:30 AM") + Text block with a simple list |
| Address card + directions | Text block + Button linking to Google Maps |
| Black statement | Section, theme Darkest, one Heading 2 sentence, nothing else |
| 2003 + history | Text block with "2003" as Heading 1 in gold, Text block, link to /who-we-are |
| Priest | Image block (round crop) + Text block |
| Parish life cards | **List section → Carousel** layout, 4 items, rounded images |
| Festival | Section, theme Accent. Text + 3 small Text blocks for the days + menu as text |
| Give | Centered Heading 2 + one Button to /campaigns |

### Rules that make it look like Apple
- **One idea per section.** One headline, one or two lines of text, one button.
- **Big type, few words.** Headlines of 3 to 7 words. Cut anything that repeats.
- **Lots of empty space.** Section padding Large; resist filling gaps.
- **Only red, gold, white and black.** No other colours anywhere, including in photos' overlays.
- **Real photos, edited consistently.** Same warm tone and brightness for every image.
- **Buttons say what happens.** "Plan a visit", "Get directions", "Give online".

## What Squarespace can't do natively

- **"Pinned" scroll sequences** (a section stays fixed while content plays through it, as on Apple product pages). This takes custom code beyond this kit. It's possible with Code Injection, but it's fragile in the editor and on mobile. The concept uses the lighter "words light up as you scroll" effect instead, and that can be added later on request.
- **Exact selectors.** The CSS targets Squarespace 7.1's standard class names. Templates vary a little, so if one effect doesn't show up, that selector needs a small tweak for this site.

## Content still needed from the parish

The concept uses only facts confirmed publicly or found in this repo:
- name and tagline
- address: 350 Wheatfield St
- 8:30 AM liturgy
- Fr. Mark Iskander
- the 2003 founding under H.G. Bishop David
- festival hours and menu, from `config.json`

Still needed:
- the full weekly schedule (the other rows in the preview are placeholders)
- real descriptions of the ministries
- photos: church exterior, interior and icons, clergy, festival
- the exact current red and gold hex codes
