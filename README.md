# SpardhaIAS Theme Integration Guide

This repository contains a static theme for the SpardhaIAS website. You can use it as a
standalone landing page or merge it into Blogspot (Blogger).

## Files
- `index.html` – main page markup
- `styles.css` – styling
- `script.js` – interactivity (navigation toggle, counters, testimonials slider, modals)

## Option A: Run locally (preview)
1. From the repo root, start a local server:
   ```bash
   python -m http.server 8000
   ```
2. Open `http://localhost:8000` in your browser.

## Option B: Host as a standalone site
Upload `index.html`, `styles.css`, and `script.js` to any static host (e.g., GitHub
Pages, Netlify, Vercel, or shared hosting). Ensure all three files live in the same
folder so the relative references work.

## Option C: Integrate into Blogspot (Blogger)
Blogger templates require that all CSS and JS are embedded in the template HTML.

1. **Open Blogger** → *Theme* → **Edit HTML**.
2. **Backup your current theme** (download the template) before changes.
3. **Paste HTML**
   - Replace the `<body>` contents with the `<body>` from `index.html`.
   - Keep the Blogger `<b:skin>` and required `<b:...>` tags intact.
4. **Embed CSS**
   - Copy the contents of `styles.css`.
   - Paste it inside `<b:skin><![CDATA[ ... ]]></b:skin>` (or the `<style>` block)
     in the Blogger template.
5. **Embed JS**
   - Copy the contents of `script.js`.
   - Paste it just before `</body>` inside a `<script>` tag.
6. **Save** and **Preview** to confirm layout and interactions.

### Tips for Blogger
- If you already have a header/footer, remove duplicates to avoid double navigation.
- To keep Blogger widgets, wrap the theme sections around `<b:section>` placeholders.

## Customization
- Update text, phone, and email in `index.html`.
- Replace colors and fonts in `styles.css` under `:root`.
