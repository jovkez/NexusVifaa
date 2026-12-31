# NexusVifaa website

Static website for NexusVifaa (Moshi): minor industrial maintenance, safety equipment and pump spare parts.

The public address is https://nexusvifaa.netlify.app (deployed by hand). `index.html` is the home page, `katalogi/` the catalogue and `blog/` the articles. `site.css` and `site.js` are shared by the home page and the catalogue.

`app/hours.js` holds the opening hours and closed days for every page. Add a holiday to the `FIXED` list there, or correct a moon-dated one in `EXACT`.

## App

`app/` is the installable NexusVifaa app (a web app, no build step). Customers pick items and send the request on WhatsApp or by email.

- Items, wording and contact details are at the top of `app/app.js`.
- After changing any file in `app/`, raise `VERSION` in `app/sw.js` so installed phones get the update.
