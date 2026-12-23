# Skytravel (Qatar)

A static travel agency website (HTML, CSS, JavaScript; no build step) made from [DESIGN-BRIEF.md](DESIGN-BRIEF.md).

## Run
Open `index.html`, or serve the folder: `python3 -m http.server 8000`, then visit http://localhost:8000.
Photos, video, fonts and maps load from the internet.

## Edit
- Content, prices, contact details, currency: `assets/js/data.js`
- Colours, type, layout: `assets/css/styles.css`
- Pages and behaviour: `assets/js/app.js`
- Themes and the three homepage concepts: open `#/design-system`, or add `?theme=ocean` to the address.

## Before going live
- [ ] Set `SITE.formEndpoint` in `data.js`. Until then forms run in demo mode and send nothing.
- [ ] Replace the sample phone, WhatsApp, email, address, map location, hours and social links.
- [ ] Replace sample prices, offers and testimonials with real ones, then remove the "sample" and "demo" labels.
- [ ] Have the privacy, terms and cancellation text reviewed.
- [ ] Connect real sign-in and translations, or remove those two controls.
- [ ] Check that each photo shows the place you say it does, or swap in your own.
