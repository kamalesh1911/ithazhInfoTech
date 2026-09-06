# ITHAZH Infotech — Website

A 4-page static site: **Home, Our Services, About Us, Contact Us**.
Pure HTML/CSS/JS — no build step, no server required. Upload as-is to any host.

```
ithazh-website/
├── index.html          Home (hero, services overview, about teaser, CTA)
├── services.html       Full service list (6 services, "Know more" links)
├── about.html          About Us (story, values, stats)
├── contact.html        Contact form + details + map
├── css/style.css        All styling
├── js/script.js         Mobile nav + contact form logic
├── images/
│   ├── logo-full.png    Horizontal logo (used in the header)
│   ├── logo-mark.png    Petal mark only (source for the icons below)
│   ├── favicon-16.png / favicon-32.png
│   ├── apple-touch-icon.png
│   └── icon-192.png / icon-512.png
└── README.md
```

## 1. The contact form → your email

The form on `contact.html` is wired to **[FormSubmit](https://formsubmit.co)**,
a free service that emails form submissions straight to an address — no
backend code needed. It currently points to:

```html
<form id="contact-form" action="https://formsubmit.co/admin@ithazh.in" method="POST">
```

**One-time activation (important):** the first time the form is submitted
from your live domain, FormSubmit sends a confirmation email to
`admin@ithazh.in`. Open that email and click **"Activate form"** — after
that, every future submission is delivered to that inbox automatically. Test
this yourself right after you deploy the site.

Other things to know:
- It's free for this use (no signup required to just receive mail this way).
- `_captcha` is set to `false` for a smoother experience; a hidden honeypot
  field (`_honey`) is included instead to catch spam bots.
- If you'd rather use a different provider (e.g. your own backend, Web3Forms,
  EmailJS, Netlify Forms, or Getform), just swap the `action` URL and hidden
  fields in `contact.html` — the visible fields (`Name`, `Email`, `Phone`,
  `Service`, `Message`) can stay the same.
- If you host on **Netlify**, you can alternatively delete the `action`
  attribute, add `data-netlify="true"` to the `<form>` tag, and Netlify will
  handle submissions natively (route notifications to your email from the
  Netlify dashboard).

## 2. Editing content

- **Company details** (email, phone, address, hours) appear in the footer of
  every page and in `contact.html` — search for `admin@ithazh.in`,
  `+91 00000 00000`, and `Chennai, Tamil Nadu, India` to update them
  everywhere (a simple find-and-replace across all `.html` files works).
- **Services** are listed as cards in `index.html` (`#services` section) and
  in full detail in `services.html`. Edit the text directly; each card icon
  is a small inline SVG so no image editing is needed.
- **Map**: `contact.html` embeds a generic Google Maps view centered on
  Chennai. Replace the `src` of the `<iframe>` with your exact address's
  embed link from Google Maps ("Share" → "Embed a map") once you have a
  registered office address.
- **Logo**: swap `images/logo-full.png` / `images/logo-mark.png` with new
  files of the same name to update the logo everywhere, or edit the `src`
  attributes if you rename them.

## 3. Fonts

The site loads **Fraunces** (headings) and **IBM Plex Sans** (body/UI) from
Google Fonts via a CDN `<link>` in each page's `<head>`. This requires an
internet connection when the site is live (which any hosted site has) —
nothing to install.

## 4. Hosting

This is a static site, so it works on any static host:

- **Netlify / Vercel**: drag-and-drop the folder, or connect a Git repo — zero
  configuration needed.
- **GitHub Pages**: push the contents to a repo and enable Pages on the
  `main` branch.
- **Any shared hosting (cPanel, etc.)**: upload the contents of this folder
  into `public_html/` (or your web root) via FTP/File Manager.

There's no `.env`, no dependencies, and no build command — the files can be
opened directly in a browser for local preview (double-click `index.html`),
though the contact form will only send mail once the site is on a real
domain (FormSubmit requires a live URL, not `file://`).

## 5. Suggested next steps

- Replace the placeholder phone number and exact office address.
- Confirm the FormSubmit activation email once live (step 1 above).
- Add real photos of your team, office or past installation work where you'd
  like more visual proof — the current design leans on the brand's SVG mark
  and typography, but photography can be dropped into the About page easily.
