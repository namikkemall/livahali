# Liva Halı — Agent & Catalog State Log

> Maintained per `.agent/rules/agent-log.md`. Read before making catalog or storefront changes, and update after every session.

---

## Current State Summary

- **Total Collections:** **50** (`31` Karmen Halı + `19` Saten Tekstil)
- **Total Models:** **441** (`274` Karmen Halı + `167` Saten Tekstil)
- **İpek Serisi (`isSilk: true` — 7 Collections):**
  - `cosmos` (Cosmos — 9 models)
  - `diamente` (Diamente — 8 models)
  - `etro` (Etro — 7 models)
  - `imperial-luxe` (Imperial Luxe — 8 models)
  - `matris` (Matris — 10 models)
  - `viskona` (Viskona — 6 models)
  - `vogue` (Vogue — 10 models)
- **Hero Banners (`public/images/hero/`):** 8 unified `1440×480` WebP banners, all clickable (`<a href="...">`) to their respective collection/filter routes, with shrunk Liva Halı logo pill and promotional badges.
- **Reviews (`src/data/reviews.json` + `src/components/GoogleReviews.astro`):** Zero-API-key setup; relative Turkish dates (`"6 ay önce"`, etc.) computed dynamically on the client from ISO timestamps (`Intl.RelativeTimeFormat('tr')`). Refreshable locally via `npm run scrape-reviews`.

### Strict Exclusions (Never Re-Add Unless Explicitly Requested)
- **Karmen "Web'e Özel" (Strictly Excluded):** `konfor`, `london`, `alpi`, `fabay`, `humble`, `lyka`, `web-ozel-halilar`, and any product listed under `karmenhali.com/web-ozel-halilar`.
- **Discontinued Karmen Collections:** `art`, `dark`, `decor`, `farah`, `fresco`, `loop`, `lotus`, `lotus-plus`, `marvel`, `nexus`, `post-touch`, `silva`, `sumer`, `truva`, `wool`, `zenith`.
- **Discontinued Saten Collections:** `crown`, `pixel`, `quatro`, `step`, `tablo`, `wonder`.
- **Discontinued Models:** 192 discontinued models removed across commits `31f2714`, `f88a17c`, `99721bb`, and `da8fe17` (excluding `cosmos-*` and `imperialluxe-*` which were explicitly restored for İpek Serisi).
- **Image Policy:** Never generate AI carpet/banner images; always use real scraped product/room photos.

---

## Session Changelog

### 2026-12-13 — Banner Logo Upsize, Mobile Banners & Corporate Trust Bar Polish
- **Banners (`public/images/hero/` & `public/images/hero/mobile/`):**
  - Enlarged the Liva Halı logo badge (`42px` desktop / `34px` mobile) across all 8 desktop (`1440×480`) banners and generated 8 mobile-native (`720×440`) banners served via `<picture>` in `src/pages/index.astro`.
  - Replaced rounded pastel pills on banners with sharp architectural typography and hairline rules.
- **UI & Mobile Polish:**
  - Replaced rounded pastel gradient cards in `src/components/PromoStrip.astro` with a clean architectural 4-column corporate bar (`Peşin Fiyatına 9 Taksit`, `Tüm Ülkeye Ücretsiz Kargo`, `Yetkili Bayi Güvencesi`, `30+ Yıllık Mağaza Tecrübesi`).
  - Removed `✦` symbols across `Navbar.astro`, `CategoryCard.astro`, `catalog/index.astro`, `catalog/[category]/index.astro`, and `index.astro`.
  - Fixed mobile hero arrow placement and made the mobile İpek Serisi grid symmetrical (`grid-cols-2` with mobile CTA tile).
  - Updated store address in `src/components/Footer.astro` to `Hüseyin Avni Ulaş Mah., Şehit Abdul Kadir Güngör Blv., Doğukent Sitesi B Blok, 25080 Yıldızkent / Erzurum`.
- **Dynamic Google Maps Reviews:**
  - Populated `src/data/reviews.json` with 12 newest full-text 5-star Google Maps reviews (1 week to 4 months old, `123` total reviews, `5.0` rating) and upgraded `src/components/GoogleReviews.astro` into a paginated, auto-rotating 3-card showcase with dynamic relative Turkish dates.
  - Added interactive `--headed` persistent-profile mode to `scripts/scrape-reviews.js` (`npm run scrape-reviews -- --headed`) so full Maps reviews can be refreshed locally without API keys.

### 2026-12-11 — Corporate Overhaul, İpek Serisi, Catalog Sync & Clickable Banners
- **UI & Corporate Overhaul:**
  - Slimmed header in `src/components/Navbar.astro` (logo reduced from `h-16` to `h-10 sm:h-11`), added top announcement bar highlighting **Peşin Fiyatına 9 Taksit**, **Tüm Türkiye'ye Ücretsiz Kargo**, and phone link, plus `✦ İpek Serisi` navigation link.
  - Added `src/components/PromoStrip.astro` (vibrant trust & payment/shipping callouts on homepage and compact variant on product detail pages).
  - Updated `src/pages/index.astro` with clickable hero banners, Karmen-style quick collection thumbnail strip, dedicated **İpek Serisi Koleksiyonları** section, and dynamic `<GoogleReviews />`.
  - Updated `src/components/CategoryCard.astro`, `src/pages/catalog/index.astro`, and `src/pages/catalog/[category]/index.astro` to support `isSilk` (`✦ İpek Serisi` badges and `?filter=ipek` tab + anti-FOUC filtering).
  - Updated `src/layouts/BaseLayout.astro` meta description to derive collection count dynamically and adjusted `src/components/Footer.astro` logo sizing and copy.
- **Hero Banners Remade (`public/images/hero/`):**
  - Replaced all 11 old hero banners (which had oversized watermark logos or outdated/discontinued series) with 8 unified `1440×480` WebP banners (`01-ipek-serisi.webp` through `08-look-black-koleksiyonu.webp`) using clean Karmen/Saten photography, small Liva Halı logo pills, and 9 Taksit / Ücretsiz Kargo badges.
- **Dynamic Google Maps Reviews:**
  - Created `src/data/reviews.json`, `src/components/GoogleReviews.astro`, and `scripts/scrape-reviews.js` (`npm run scrape-reviews`). Note: unauthenticated Google Maps sessions receive Google's limited view (`rating` visible, review list hidden behind sign-in), so `reviews.json` stores ISO `publishedAt` timestamps and computes live relative dates client-side without any deployment API keys.
- **Catalog Added / Restored:**
  - **Karmen New Collections:** `tuffy` (21 models), `best-colour` (3 models).
  - **Karmen Restored for İpek Serisi:** `imperial-luxe` (8 models, specs from `karmen-details.json`), `cosmos` (9 models, specs restored from git history `99721bb~1`).
  - **Karmen Incremental Models:** `focus` (`focus-fo003a`, `focus-fo005j`), `fontana` (`fontana-ft004b`), `leon` (`leon-ln001k-...`, `leon-ln003k-...`), `vogue` (`vogue-vg006g`), `zeen` (`zeen-ze001b-ozel-olcu-kesme-hali`, `zeen-ze002w-ozel-olcu-kesme-hali`).
  - **Saten New Collections:** `midas` (9 models), `stena-kids` (4 models), `stena-amorf` (3 models), `velva` (6 models).
  - **Saten Incremental Model:** `armada` (`ad001l`).
- **Removed / Excluded:**
  - Excluded Karmen `"Web'e Özel"` collections (`konfor`, `london`, `alpi`, `fabay`, `humble`, `lyka`) and updated `scripts/scrape-parent.js` + `scripts/scrape-saten.js` + `scripts/enrich-saten.js` to enforce `"Web'e Özel"` and discontinued exclusions automatically (and fetch `width=1000` HD images on Karmen).
  - Skipped all previously removed discontinued collections (`loop`, `lotus`, `dark`, `sumer`, `truva`, `decor`, `crown`, `tablo`, `pixel`, `quatro`, `step`, `wool`, `fresco`, `zenith`, `farah`, etc.).
  - Removed 11 old watermarked/outdated hero images from `public/images/hero/`.
