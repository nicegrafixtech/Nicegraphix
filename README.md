# NICEGRAFIXPHOTO Website

Static one-page website for **NICEGRAFIXPHOTO** — *Creative that speaks about technology.*

- Website: https://nicegrafixpg.com/
- Email: Nicetech667@gmail.com
- WhatsApp: +234 701 869 3014

The page has one goal: get a qualified visitor to start a project enquiry or book a call.
Main call to action: **“Let’s build something remarkable together.”**

## Files

| File | What it does |
| --- | --- |
| `index.html` | All page content: hero, who it's for, services, process, FAQ, enquiry/contact, footer. |
| `styles.css` | All styling. Design tokens (colours, type scale) are at the top — change them in one place. |
| `script.js` | Footer year, service pre-selection, and the enquiry form behaviour (see below). |

The logo is embedded directly in `index.html` as a base64 data URI (circular N mark in the
header, hero and favicon; full lockup in the footer), so the site needs no image files.

## Design system

- **Palette (60/30/10):** ink black `#05070D` (60%), white `#FFFFFF` (30%), electric blue `#00A3FF` (10%).
- **Fonts (Fontshare):** Clash Display for headings, Satoshi for body text.
- **Type scale:** 16px base, Major Third (×1.25) in rem — p 16, h6 20, h5 25, h4 31, h3 39, h2 49, h1 61.
  Letter-spacing: h6 −0.5%, h3 −1.5%, h1 −2%. Line-height: p 150%, h4 130%, h2 110%, h1 100%.
- **Grid:** 12 columns desktop, 8 tablet, 4 mobile.
- **Spacing:** 8-point system (8, 16, 24, 32, 64, 128).
- **Contrast:** body text at least 4.5:1 on its background.

## Enquiry form behaviour

Static hosting has no backend, so the form does **not** submit to a server and stores nothing.
When a visitor fills it in and chooses **Send via WhatsApp** or **Send via email**, `script.js`
turns the fields (name, business, service, budget, message) into a prefilled WhatsApp or email
message. The visitor reviews it and presses send in WhatsApp or their mail app.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy

This is a plain static site — no build step.

- **Vercel:** import this repository, keep the default settings (framework preset: *Other*,
  no build command, output directory: root), and deploy. Then add your domain under
  Project → Settings → Domains if you want it on nicegrafixpg.com.
- **GitHub Pages / Netlify / any static host:** publish the repository root as-is.

## Editing tips

- Change colours or font sizes in the `:root` tokens at the top of `styles.css`.
- Edit wording directly in `index.html` — sections are labelled with comments.
- The WhatsApp number and email used by the form live at the top of the form section in `script.js`.
