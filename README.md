# FTC Team Website

A plain HTML/CSS/JS site with no build step. The design follows `../FTC_TEAM_WEBSITE.md`.

## Edit your team info
Open `js/config.js` and change the name, team number, city, season, email and social links. They update on every page.

## Add photos
Every grey-blue `<div class="ph">…</div>` box is a placeholder. Replace each one with an image:

```html
<img src="assets/img/robot.jpg" alt="Our 2026 robot" loading="lazy" style="border-radius:14px">
```

Put images in `assets/img/`.

## Header & footer
These are built once in `js/main.js` (the `PAGES` list) and used on every page.

## Preview locally
```bash
python3 -m http.server 8090 --directory ftc-website
```
Then open http://localhost:8090.

## Publish free
Push this folder to a GitHub repo and turn on **GitHub Pages**, or drag it into **Netlify Drop**.

## Contact form
There's no server, so the form opens the visitor's email app with the message filled in. To get messages straight to your inbox, sign up for a form service such as Formspree and set the form's `action` to the URL it gives you.
