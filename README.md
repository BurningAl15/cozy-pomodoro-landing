# Cozy Pomodoro — Landing Page

Marketing landing page for the **Cozy Pomodoro** iOS/Android app.

🌐 **Live:** [cozy-pomodoro-landing.vercel.app](https://cozy-pomodoro-landing.vercel.app)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (Pages Router) |
| Language | TypeScript |
| Styling | Vanilla CSS + CSS custom properties |
| i18n | Custom `translations.ts` — 8 languages, React Context |
| Carousel | Swiper.js (EffectCards + Autoplay) |
| Icons | Lucide React |
| Deployment | Vercel (auto-deploy on push to `main`) |

## Product and release copy

Cozy Pomodoro 1.5.0 is publicly available on Android and iOS, as confirmed by the product owner on 2026-11-09. The homepage's localized release section is maintained in `locales/productContent.ts`; its badges must describe the release as available, never as coming soon.

Version 1.5.0 includes iOS Live Activities and home-screen widgets for Android and iOS, along with iOS focus-music resume behavior and Android widget reliability fixes. Before changing public availability claims, confirm them with the owner; do not reuse this README's former internal-testing status.

Browser extension: the homepage says "coming soon to Microsoft Edge". When the Edge Add-ons listing is public, set `EDGE_ADDON_URL` in `locales/extensionContent.ts` and the badge becomes a download link. The "Cozy Pomodoro" already on the Chrome Web Store belongs to another developer; do not link it.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Main landing (Hero, Features, Theme Store, FAQ) |
| `/privacy` | Privacy Policy (8 locales) |
| `/terms` | Terms of Service |
| `/rating` | Age Rating explanation |
| `/credits` | Music credits / attribution |
| `/support` | Help center |
| `/delete-account` | Account deletion instructions |

## Supported Languages

🇺🇸 English · 🇪🇸 Español · 🇧🇷 Português · 🇩🇪 Deutsch · 🇫🇷 Français · 🇮🇹 Italiano · 🇯🇵 日本語 · 🇰🇷 한국어

## Performance Architecture

- **LCP image** (`cozy_light`) preloaded via `<link rel="preload">` in document head
- **Hero image randomization** — fixed LCP image on first paint, random image silently preloaded via `new Image()` and faded in after cache-warm (no double download penalty)
- **Google Fonts** loaded async via `media="print"` → `onLoad` swap (zero render-blocking)
- **ThemeStore images** — `loading="lazy"` with explicit `width`/`height` on all 27 images
- **JSON-LD** `SoftwareApplication` schema for Google Rich Results
- **Open Graph + Twitter Card** meta tags

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Project Structure

```
components/     # Hero, Features, ThemeStore, Footer, Layout, ...
pages/          # index.tsx, privacy, terms, rating, credits, support
locales/        # translations.ts (all 8 languages)
styles/         # globals.css
public/assets/  # carousel images, theme thumbnails, badges
```

## Related

- **App:** [`../CozyApp/`](../CozyApp/) — Flutter mobile app (iOS + Android)
- **Overview:** [`../PROJECT_OVERVIEW.md`](../PROJECT_OVERVIEW.md) — Full project documentation
- **Current app state and QA:** [`../CozyApp/docs/COZY_PRODUCT_REFERENCE_2026-10-14.md`](../CozyApp/docs/COZY_PRODUCT_REFERENCE_2026-10-14.md)
- **Verified marketing claims and post ideas:** [`../CozyApp/docs/MARKETING_FEATURES_AND_POSTS_2026-10-14.md`](../CozyApp/docs/MARKETING_FEATURES_AND_POSTS_2026-10-14.md)
