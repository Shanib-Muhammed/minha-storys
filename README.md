# Shiriin's little world ♡

A responsive, pastel editorial-style personal website for the Instagram creator **@storiesoffshiriin**.

## Run locally
No build tools are required. Open `index.html` in a browser, or run a local static server:

```bash
python -m http.server 5500
```
Then visit http://localhost:5500.

## Personalise the site
1. Replace the profile text in `index.html` with details approved by Shiriin.
2. Replace the gradient placeholder blocks in the gallery with her photos (use images she has permission to share).
3. Add or replace gallery cards with captions and categories. Supported categories: `everyday`, `favourites`, and `memories`.
4. Update the Instagram links if her username changes.
5. Add real post/reel links beside the relevant photos if desired.

## Instagram content note
This is a fan/personal showcase site, not an automatic Instagram mirror. Instagram does not provide a supported public API that lets an unrelated website freely copy every post, Reel, Story, and Highlight from another person's account. Private content, expired Stories, and Close Friends content are not available to the public. Ask Shiriin for the original photos/videos and permission before publishing them. For individual public posts, use Instagram's official embed/share options or link back to the original post. Never put her Instagram password or session cookie in this project.

## Deploy
This is a static site and can be deployed directly to GitHub Pages, Netlify, or Vercel. On Vercel, select the repository and use the default static settings (no build command; output directory `.`).
