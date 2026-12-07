# NEXUS // Multi-Game Stats & Showcase Hub

A multi-game player dashboard supporting **Valorant**, **Genshin Impact (Enka.Network UID backend)**, **Wuthering Waves**, and **NTE (Neverness to Everness)** with per-game UI themes and per-character inspector backdrops.

- **GitHub Pages (Static):** https://abhixsin.github.io/game-landing-page/
- **Vercel (Frontend + `/api/enka` Serverless Backend):** Deploy directly from this repo (`vercel --prod` or import on https://vercel.com/new) for automatic **UID-only** Enka.Network fetching with zero JSON copy-pasting!

## Backend (`api/enka.js`)

Vercel automatically deploys `api/enka.js` as a serverless endpoint at `/api/enka?uid=<UID>`, forwarding `https://enka.network/api/uid/<UID>/` with a `User-Agent` header, 60-second edge caching, and `Access-Control-Allow-Origin: *`.
