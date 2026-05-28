# Crowned · Master Barbers

Vintage-inspired barbershop site (UK-aesthetic vibe, walk-in friendly). Single-page HTML/CSS/JS — no build step.

## Run

Double-click `index.html`, or for live reload:

```powershell
# Any local server works. Examples:
npx serve .
# or
python -m http.server 8000
```

Then open http://localhost:8000

## Where to drop your assets

| Slot | File path | Notes |
|---|---|---|
| Logo (favicon & loader) | `assets/logo.svg` | Replace with your real crown/logo SVG |
| About portrait | `assets/images/about.jpg` | ~4:5 portrait, atmospheric shop shot |
| Gallery (6) | `assets/images/gallery-1.jpg` … `gallery-6.jpg` | Mixed sizes ok, fills frames |
| OG share card | `assets/images/og-card.jpg` | 1200×630 for social previews |

Images auto-swap in once the files exist — placeholders fall away on their own.

## Where to edit content

| What to change | Where |
|---|---|
| Brand name, taglines | `index.html` — search `CROWNED` / `Master Barbers` |
| Services & prices | `index.html` — `<!-- SERVICES -->` block |
| Barber names & specialities | `index.html` — `<!-- BARBERS -->` block |
| Address, hours, phone | `index.html` — `<!-- BOOK & VISIT -->` + footer + JSON-LD in `<head>` |
| Testimonials | `index.html` — `<!-- TESTIMONIALS -->` block |
| Colour palette | `styles.css` — `:root` tokens at the top |
| Fonts | `styles.css` — `:root` `--font-*` tokens |

## Booking form

Bookings go out two ways — **WhatsApp** (instant) and **email** (reliable record). Set two values at the top of the booking block in `script.js`:

```js
const WHATSAPP_NUMBER = '91XXXXXXXXXX';        // your number: country code + number, digits only (no +, spaces, dashes)
const WEB3FORMS_KEY   = 'YOUR-WEB3FORMS-KEY';  // free key from https://web3forms.com
```

- **WhatsApp** — on submit, the confirmation modal shows a "Confirm on WhatsApp" button that opens a chat to your number with the full booking pre-filled. Works with zero signup; just set the number (e.g. `919876543210`).
- **Email** — grab a free access key at [web3forms.com](https://web3forms.com) (takes ~30s, no server to run), paste it in, and every booking is emailed to the address tied to that key. Until a real key is set, email is skipped and only the WhatsApp button + modal run.

Prefer a full scheduling calendar instead (live slots, reminders, no double-booking)? Say the word and I'll swap in a Fresha/Booksy embed.

## Stack

- Plain HTML5 / CSS3 / vanilla JS — zero dependencies, zero build
- Google Fonts: Cinzel · Playfair Display · Cormorant Garamond · Bebas Neue
- Schema.org `HairSalon` markup in `<head>` for SEO/local search
- Fully responsive, prefers-reduced-motion honoured, accessible nav

## Palette

```
--oxblood       #5a1a1a   (signature)
--gold          #c9a961   (antique brass)
--cream         #f4ecd8   (parchment)
--ink           #1a1410   (deep black-brown)
```
