# ICEE PENGUINZ

Static site for FTC Team #37353, a student-led non-profit in Frisco, Texas. Plain HTML, CSS, and JS — no build step. It is set up for GitHub Pages (`.nojekyll`, relative asset paths).

## Edit team facts
Open `js/config.js` for the team name, number, city, season, email, and Zelle address. Those values fill the header, footer, and donate blocks.

## Preview
```bash
python3 -m http.server 8090
```
Then open http://localhost:8090.

## Contact form
There is no server. Submitting the form opens the visitor’s email app with the message filled in, and shows a copy fallback if that does not happen.
