# Shiriin — Videography Portfolio

A responsive, cinematic portfolio for Shiriin (@storiesoffshiriin). It includes her supplied portrait, a Netflix-inspired horizontal rail of Instagram work, project search, category filtering, an Instagram embed viewer, services, biography and contact links.

## Run locally

Open `index.html` in a browser, or run:

```bash
python -m http.server 5500
```

Then visit http://localhost:5500.

## Instagram portfolio

The twelve Instagram post links supplied for this portfolio are displayed as selectable poster cards. Selecting a card opens an Instagram embed inside the project viewer, with a direct link to the original post.

Instagram controls whether a post can be embedded. The source account must be public and have embedding enabled; browser privacy extensions, login requirements, age gates, region restrictions or Instagram changes may prevent the inline player from loading. The direct Instagram link remains available as a fallback. A linked post may be a video, Reel, carousel or photo depending on what the creator originally published.

The site does not scrape Instagram, access private posts, or copy Stories/Highlights automatically. Keep the supplied portrait and linked posts only with Shiriin's permission, and confirm permission for any client/subject media shown in the portfolio.

## Update the portfolio

- Edit the twelve `data-instagram` URLs in `index.html` to add, remove or reorder work.
- Replace poster gradient classes with approved project thumbnail images when available.
- Update the bio, services, service area and booking contact details with information Shiriin confirms.
- The supplied portrait is embedded locally in the page so it appears without a separate image host.

## Deploy

The site is static and deploys from the GitHub `main` branch to Vercel automatically. No build command is required.
