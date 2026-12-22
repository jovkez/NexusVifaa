# NexusVifaa website

Static website for NexusVifaa (Moshi): minor industrial maintenance, safety equipment and pump spare parts.

Served with GitHub Pages from the `main` branch. Edit `index.html` to change the home page. Blog articles are in the `blog/` folder.

## App

`app/` is the installable NexusVifaa app (a web app, no build step). Customers pick items and send the request on WhatsApp or by email.

- Items, wording and contact details are at the top of `app/app.js`.
- After changing any file in `app/`, raise `VERSION` in `app/sw.js` so installed phones get the update.
