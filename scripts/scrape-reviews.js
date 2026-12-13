/**
 * scrape-reviews.js
 * ─────────────────
 * Refreshes Google Maps business rating, total review count & public reviews
 * into src/data/reviews.json without storing API keys in deployment.
 *
 * Usage:
 *   npm run scrape-reviews             # headless refresh
 *   npm run scrape-reviews -- --headed # visible Chrome with persistent profile (~/.cache/livahali-gm-profile)
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';

const REVIEWS_FILE = path.join(process.cwd(), 'src/data/reviews.json');
const COLORS = [
  'bg-amber-100 text-amber-800',
  'bg-blue-100 text-blue-700',
  'bg-green-100 text-green-700',
  'bg-purple-100 text-purple-700',
  'bg-rose-100 text-rose-700',
];

function relativeToIso(label) {
  const now = new Date();
  const s = (label || '').toLocaleLowerCase('tr');
  const numMatch = s.match(/(\d+)/);
  const n = numMatch ? parseInt(numMatch[1], 10) : 1;
  if (s.includes('gün')) now.setDate(now.getDate() - n);
  else if (s.includes('hafta')) now.setDate(now.getDate() - n * 7);
  else if (s.includes('ay')) now.setMonth(now.getMonth() - n);
  else if (s.includes('yıl')) now.setFullYear(now.getFullYear() - n);
  return now.toISOString();
}

async function run() {
  const headed = process.argv.includes('--headed');
  const current = JSON.parse(fs.readFileSync(REVIEWS_FILE, 'utf-8'));
  const profileDir = path.join(os.homedir(), '.cache', 'livahali-gm-profile');

  const browser = headed ? null : await chromium.launch({ headless: true });
  const context = headed
    ? await chromium.launchPersistentContext(profileDir, { headless: false, locale: 'tr-TR', viewport: { width: 1280, height: 900 } })
    : await browser.newContext({ locale: 'tr-TR' });
  const page = context.pages()[0] || await context.newPage();

  try {
    await page.goto(current.mapsUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await page.waitForTimeout(3500);

    if (headed) {
      console.log('🌐 Görünür tarayıcı açıldı. Sınırlı görünüm çıkarsa Google hesabınızla giriş yapıp Yorumlar sekmesini açabilirsiniz (120 sn bekleniyor)...');
      // Try clicking Yorumlar tab automatically if already visible
      const reviewsTab = page.locator('button[role="tab"]:has-text("Yorumlar"), button:has-text("Yorumlar")').first();
      if (await reviewsTab.isVisible().catch(() => false)) {
        await reviewsTab.click();
      }
      // Wait up to 120s for review cards to load (e.g. while user logs in)
      await page.waitForSelector('div.jftiEf', { timeout: 120000 }).catch(() => {});
      await page.waitForTimeout(1500);

      // Sort by newest if sort button is visible
      const sortBtn = page.locator('button[aria-label*="Sırala"], button:has-text("Sırala")').first();
      if (await sortBtn.isVisible().catch(() => false)) {
        await sortBtn.click();
        await page.waitForTimeout(600);
        const newestOpt = page.locator('[role="menuitemradio"]:has-text("En yeni")').first();
        if (await newestOpt.isVisible().catch(() => false)) {
          await newestOpt.click();
          await page.waitForTimeout(2000);
        }
      }

      // Expand "Daha fazla" buttons on visible reviews
      const moreBtns = page.locator('button.w8nwRe');
      const count = await moreBtns.count();
      for (let i = 0; i < Math.min(count, 8); i++) {
        await moreBtns.nth(i).click().catch(() => {});
      }
      await page.waitForTimeout(500);
    }

    const extracted = await page.evaluate(() => {
      const bodyText = document.body.innerText || '';
      const isLimitedView = bodyText.includes('sınırlı görünüm') || bodyText.includes('limited view');

      let rating = null;
      const ratingEl = document.querySelector('div.F7nice span[aria-hidden="true"]');
      if (ratingEl) {
        const parsed = parseFloat(ratingEl.textContent.replace(',', '.'));
        if (!Number.isNaN(parsed)) rating = parsed;
      }

      let totalReviews = null;
      const countEl = document.querySelector('div.F7nice span[aria-label*="yorum"], div.F7nice span[aria-label*="review"]');
      if (countEl) {
        const m = (countEl.textContent || countEl.getAttribute('aria-label') || '').match(/(\d+)/);
        if (m) totalReviews = parseInt(m[1], 10);
      }

      const cards = Array.from(document.querySelectorAll('div.jftiEf'));
      const reviews = cards.map((card) => {
        const name = card.querySelector('.d4r55')?.textContent?.trim() || '';
        const timeText = card.querySelector('.rsqaWe')?.textContent?.trim() || '';
        const text = card.querySelector('.wiI7pd')?.textContent?.trim() || '';
        const starsLabel = card.querySelector('.kvMYJc')?.getAttribute('aria-label') || '5';
        const starMatch = starsLabel.match(/(\d+)/);
        const stars = starMatch ? parseInt(starMatch[1], 10) : 5;
        return { name, timeText, text, stars };
      }).filter((r) => r.name && r.text.length > 15).slice(0, 6);

      return { isLimitedView, rating, totalReviews, reviews };
    });

    if (extracted.rating) current.rating = extracted.rating;
    if (extracted.totalReviews) current.totalReviews = extracted.totalReviews;

    if (extracted.reviews.length > 0) {
      current.reviews = extracted.reviews.map((r, i) => ({
        name: r.name,
        initial: r.name.charAt(0).toUpperCase(),
        color: COLORS[i % COLORS.length],
        rating: r.stars,
        publishedAt: relativeToIso(r.timeText),
        text: r.text,
      }));
      console.log(`✅ Google Maps'ten ${extracted.reviews.length} güncel yorum çekildi (${current.totalReviews || '?'} toplam).`);
    } else if (extracted.isLimitedView) {
      console.log('ℹ️ Google Maps anonim oturumda sınırlı görünüm döndürdü. Tam yorumlar için `npm run scrape-reviews -- --headed` çalıştırıp Google ile giriş yapın.');
    }

    current.lastSyncedAt = new Date().toISOString();
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(current, null, 2) + '\n', 'utf-8');
    console.log('✅ src/data/reviews.json güncellendi.');
  } finally {
    await context.close();
    if (browser) await browser.close();
  }
}

run().catch((err) => {
  console.error('❌ Review scrape hatası:', err.message);
  process.exit(1);
});
