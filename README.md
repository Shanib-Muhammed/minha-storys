# Shiriin — Videography Portfolio

A responsive, cinematic portfolio website scaffold for Shiriin (@storiesoffshiriin). It is designed as a client-facing work showcase, with Netflix-inspired horizontal project rails, category filters, project search, a video preview dialog, an about section, services and a direct Instagram enquiry path.

## Run locally

No build step is required. Open `index.html` in a browser, or run:

```bash
python -m http.server 5500
```

Then open http://localhost:5500.

## Add the real portfolio content

The current project titles, poster gradients and profile-photo blocks are design placeholders, not actual Instagram content.

- Replace the profile placeholders in the hero and About section with Shiriin's approved profile/portrait photo.
- In `index.html`, each `.poster-card` is one project. Replace the sample title, category, tags and poster class/artwork with the actual project details and thumbnail.
- Add `data-video="https://..."` to a poster card to connect its preview to an MP4, YouTube or Vimeo video. For Instagram posts/Reels, add a public post link and adjust the card action to open that link, or use Instagram's official embed.
- Add or remove poster cards freely. Search checks the project title, category and tags; filters use `data-category` values: `reels`, `events`, `brands`, and `creative`.
- Update the services, biography, work location, booking details and contact methods with information Shiriin confirms.

## Instagram and permissions

This site does not automatically copy every post, Reel, Story or Highlight from another Instagram account. Use media that Shiriin owns or has permission to publish, and get approval from clients/subjects where needed. Private content, expired Stories and Close Friends content should not be republished. Do not add Instagram passwords, session cookies or private API tokens to this static website.

## Search visibility

The page includes a descriptive title, meta description, Open Graph metadata and basic Person structured data. For stronger local search, add her confirmed service area, accurate business name, services, contact details and individual project descriptions. Do not publish invented client names, credits or locations.

## Deploy

The project is static and can be deployed to Vercel, Netlify or GitHub Pages. On Vercel, import this repository and use no build command with `.` as the output directory.
