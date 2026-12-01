# Sayansh Coworks — Website

A static, multipage website for **sayanshcoworks.com**, built with HTML, Tailwind CSS (compiled) and vanilla JavaScript. It has no framework and no runtime dependencies.

## Quick start

Open `index.html` in a browser. The compiled CSS is already included, so it works straight away.

To change styles or add Tailwind classes:

```bash
npm install        # first time only
npm run dev        # watches files and rebuilds assets/css/style.css
npm run build      # minified production build
```

## Structure

```
sayanshcoworks/
├── index.html            Home
├── about.html            About · Team (#team) · Testimonials (#testimonials) · FAQ (#faq)
├── services.html         Services (#hot-desk, #dedicated-desk, #private-cabin, #meeting-room, #virtual-office, #amenities)
├── pricing.html          Plans with Monthly/Yearly toggle + add-ons
├── gallery.html          Filterable grid + lightbox (?filter=workspace|meeting|events)
├── blog.html             Article grid
├── blog-details.html     Single article + sidebar
├── contact.html          Contact cards, tour form (#tour), map, FAQ
├── assets/
│   ├── css/style.css     Compiled Tailwind (do not edit by hand)
│   ├── js/main.js        All interactions
│   └── img/favicon.svg
├── src/input.css         Tailwind source + custom components (edit this)
├── tailwind.config.js    Brand colours, fonts, animations
└── package.json
```

## Features

| Feature | Where / how |
|---|---|
| Hero slider | `[data-hero]`. Fade with a slow zoom on the background, autoplay, arrows, dots and swipe |
| Count-up numbers | Any `<span data-count="1200">` animates when scrolled into view |
| Gallery and testimonial carousels | `[data-slider]`. Responsive slides per view, autoplay, drag/swipe, dots and arrows |
| Zoom on hover for every image | Wrap the image in `.zoom-img`. Hovering a `.group` card also zooms its image |
| Fixed header | The top bar collapses and the nav bar gets a shadow when you scroll |
| Mobile/tablet menu | App-style drawer from the left with submenus. Swipe from the left edge to open, swipe left or press Esc to close |
| Extras | Scroll reveal animations, back-to-top button, WhatsApp button, gallery lightbox, pricing toggle, SEO meta and LocalBusiness schema |

### Carousel options

```html
<div data-slider data-per-view="1,2,3,3,4" data-gap="20" data-autoplay="4000" data-slider-id="g">
  <div class="slider-viewport"><div class="slider-track"> …slides… </div></div>
  <div class="slider-dots"></div>
</div>
<button data-prev-for="g">‹</button> <button data-next-for="g">›</button>
```
`data-per-view` sets the slides shown at these screen widths: base, ≥640px, ≥768px, ≥1024px, ≥1280px.

## Before going live — replace placeholders

- **Phone, WhatsApp, address, email and hours.** These are placeholders (`+91 90000 00000`, Madhapur address). Search and replace them in all `.html` files.
- **Prices.** In `pricing.html` and `services.html`. The yearly price in `data-yearly` is set to 15% off.
- **Photos.** These are Unsplash stock links. Put your own photos in `assets/img/` and update each `src`. If an image fails to load, a branded placeholder appears instead.
- **Team, testimonials and blog posts.** All are sample content.
- **Forms.** The forms currently only show a thank-you message. To receive submissions, connect them to a form service such as Formspree, Web3Forms or Netlify Forms, or to your own backend. Add `action`/`method` to the form and remove `data-form`, or post from the submit handler in `main.js`.
- **Map.** Update the Google Maps query in `contact.html`.
- **Social links.** Set them in the header, drawer and footer.
