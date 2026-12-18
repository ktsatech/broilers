# Horeb Broilers — Festive Broiler Hens

A standalone, single-page site for Horeb broiler hens. It reuses the Horeb Animal Farm UI (`global.css`, `global.js`, `mediaqueries.css`) and its 3D carousel / responsive behaviour, but is completely independent and can be deployed to its own Vercel project.

## Files

- `index.html` — the whole site (hero, why-us, festive packs, gallery, order/contact, footer)
- `global.css` — copied from Horeb Animal Farm (shared design system)
- `global.js` — copied from Horeb Animal Farm (dark mode, active nav, header shrink) plus hash nav highlight
- `mediaqueries.css` — copied from Horeb Animal Farm (responsive rules)
- `broilers.css` / `broilers.js` — page-specific styles and logic
- `images.json` — **replace/upload your image URLs here**

## Adding images (images.json)

`images.json` is fetched on page load. Every item in `images` is rendered in the gallery and the first six are used in the 3D carousel. An item with `slot: "hero"` (or `category: "hero"`) is also used as the hero photo; otherwise the first image is used.

```json
{
  "images": [
    {
      "url": "https://your-cdn.com/broilers-hero.jpg",
      "title": "Festive-ready broiler hens",
      "description": "Raised with care in Nyakabirizi, Bushenyi.",
      "category": "hero",
      "slot": "hero"
    },
    {
      "url": "https://your-cdn.com/broiler-flock.jpg",
      "title": "Morning feed",
      "description": "A healthy, active flock.",
      "category": "gallery"
    }
  ]
}
```

Fields: `url` (required), `title`, `description` (or `desc`), `category`, `slot`. Anything else is ignored. If the array is empty or the file fails to load, the page shows emoji placeholders instead of broken images. The `_example` key in the supplied file is documentation only and is ignored by the script.

## Contact numbers used

| Display | Call link | WhatsApp link |
| --- | --- | --- |
| 0757 959 467 | `tel:+256757959467` | `https://wa.me/256757959467` |
| 0740 780 359 | `tel:+256740780359` | `https://wa.me/256740780359` |

Both WhatsApp links include a prefilled festive-order message. If these numbers change, update them in `index.html`.

## Deploy to Vercel

1. Create a new Vercel project and select this folder (`broiler-hens`) as the root.
2. No build command is needed — it is plain HTML/CSS/JS. Deploy as a static site.
3. After deployment, replace the placeholder URL `https://broiler-hens.vercel.app` with your real Vercel URL in:
   - `index.html` (canonical and Open Graph URL tags)
   - `robots.txt` and `sitemap.xml`
   - the Horeb Animal Farm contact page link that points to this site

## Link back to Horeb Animal Farm

The footer links to `https://horeb-animal-farm.vercel.app/contact.html`. A matching "Festive Broilers" card was added to the Horeb contact page so visitors can travel both ways.
