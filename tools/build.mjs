// The Liva site oluşturucu.
// Kullanım:  node tools/build.mjs
// content/ klasöründeki metinlerden tüm dillerin HTML sayfalarını,
// sitemap.xml ve robots.txt dosyalarını üretir. Üretilen dosyalar
// GitHub Pages tarafından doğrudan yayınlanır; elle düzenlemeyin.

import { mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, EMAIL, INSTAGRAM, LANGS, PRODUCTS, BANNERS, FAQ_PRODUCTS, GSC_VERIFICATION, CF_ANALYTICS_TOKEN } from "../content/shared.mjs";

// Cloudflare Web Analytics ölçüm kodu; jeton boşsa hiçbir şey eklenmez.
const analyticsTag = () => CF_ANALYTICS_TOKEN
  ? `\n  <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='${esc(JSON.stringify({ token: CF_ANALYTICS_TOKEN }))}'></script>`
  : "";
import SEO from "../content/seo.mjs";
import { BLOG, POSTS } from "../content/blog-tr.mjs";
import STORY, { STORY_DATE } from "../content/story.mjs";
import QUIZ, { SCORES as QUIZ_SCORES, STEPS as QUIZ_STEPS, SENSITIVE as QUIZ_SENSITIVE, TIE_ORDER as QUIZ_TIE } from "../content/quiz.mjs";
import { REVIEWS, RATINGS, RATINGS_DATE, REVIEW_UI } from "../content/reviews.mjs";
import { INSTAGRAM_UI } from "../content/instagram.mjs";
import { readFileSync } from "node:fs";
import GLOSSARY, { TERMS as GLOSSARY_TERMS, PRODUCT_TERMS } from "../content/glossary.mjs";
import MENU from "../content/menu.mjs";
import { BUY_LINKS, PRICES, SELLER, SHIP_DAYS, LEGAL, LEGAL_LANGS, LEGAL_NAV, LEGAL_DATE, SHOP_UI } from "../content/shop.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANG_CODES = Object.keys(LANGS);
const C = {};
for (const l of LANG_CODES) C[l] = (await import(`../content/${l}.mjs`)).default;

const ASSET_VERSION = "12";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- Addresses ---------- */
function url(lang, key) {
  const L = LANGS[lang];
  if (key === "home") return L.prefix;
  if (key === "faq") return `${L.prefix}${L.faq}/`;
  if (key === "routine") return `${L.prefix}${L.routine}/`;
  if (key === "story") return `${L.prefix}${STORY[lang].slug}/`;
  if (key === "quiz") return `${L.prefix}${QUIZ[lang].slug}/`;
  if (key === "glossary") return `${L.prefix}${GLOSSARY[lang].slug}/`;
  if (key.startsWith("legal:")) {
    // Yasal sayfalar yalnızca TR ve EN; diğer diller İngilizce sürüme gider.
    const l = LEGAL_LANGS.includes(lang) ? lang : "en";
    return `${LANGS[l].prefix}${LEGAL[l].pages[key.slice(6)].slug}/`;
  }
  if (key.startsWith("product:")) return `${L.prefix}${L.product}/${key.slice(8)}/`;
  // Blog yalnızca Türkçe.
  if (key === "blog") return `${L.prefix}blog/`;
  if (key.startsWith("post:")) return `${L.prefix}blog/${key.slice(5)}/`;
  throw new Error("Unknown page " + key);
}
const homeAnchor = (lang, a) => `${LANGS[lang].prefix}#${LANGS[lang].anchors[a]}`;

/* ---------- Icons ---------- */
const ICON = {
  instagram: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  instagramLg: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
  mail: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  heart: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"/></svg>',
  flask: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg>',
  drop: '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  sun: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
  play: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  album: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
};

/* ---------- Localised product images ---------- */
// assets/img/products/<id>/<lang>/<n>.webp varsa o dilde onu kullan (tools/urun-gorselleri ile üretilir).
function imgs(lang, p) {
  return p.images.map((src) => {
    const loc = src.replace(/\/([0-9]+\.webp)$/, `/${lang}/$1`);
    return lang !== "tr" && existsSync(join(ROOT, loc)) ? loc : src;
  });
}

/* ---------- Responsive images ---------- */
// tools/kucuk-gorseller.py her görselin yanına <ad>-480.webp / -160.webp (ürün) ve -640.webp (banner) üretir.
const sized = (src, w) => src.replace(/\.webp$/, `-${w}.webp`);
const hasSize = (src, w) => existsSync(join(ROOT, sized(src, w)));
const small = (src, w) => (hasSize(src, w) ? sized(src, w) : src);
const productSrcset = (src) => (hasSize(src, 480) ? `${sized(src, 480)} 480w, ${src} 800w` : "");
const bannerSrcset = (src) => (hasSize(src, 640) ? `${sized(src, 640)} 640w, ${src} 1200w` : "");
const BANNER_SIZES = "(max-width: 1248px) calc(100vw - 32px), 1200px";
const byProductId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

/* ---------- Fonts per language ---------- */
const FONT_BASE = "family=Fraunces:opsz,wght@9..144,400;9..144,500&family=Montserrat:wght@500;600&family=DM+Sans:wght@400;500";
const FONT_EXTRA = { ar: "&family=Noto+Sans+Arabic:wght@400;500;600", ru: "&family=Lora:wght@400;500&family=Noto+Sans:wght@400;500" };

/* ---------- Layout ---------- */
function layout(lang, key, { title, description, body, jsonld = [], ogImage, ogImageAlt, ogType = "website", current, preload = "", langs = LANG_CODES, extraHead = "" }) {
  const L = LANGS[lang];
  const T = C[lang].ui;
  const canonical = SITE + url(lang, key);
  // langs: bu sayfanın bulunduğu diller. Diğer dillere dil menüsü o dilin ana sayfasına gider.
  const pageUrl = (l) => (langs.includes(l) ? url(l, key) : LANGS[l].prefix);
  const alternates = langs.map((l) => `  <link rel="alternate" hreflang="${l}" href="${SITE}${url(l, key)}">`).join("\n")
    + `\n  <link rel="alternate" hreflang="x-default" href="${SITE}${url("tr", key)}">`;
  const og = ogImage || `${SITE}/assets/img/og/${L.banners}.jpg`;
  const langLinks = LANG_CODES.map((l) => {
    const cur = l === lang ? ' aria-current="true"' : "";
    return `<a href="${pageUrl(l)}" hreflang="${l}" lang="${l}" data-lang="${l}" title="${esc(LANGS[l].name)}"${cur}>${LANGS[l].short}</a>`;
  }).join("");
  const navItem = (href, label, isCurrent) => `<a href="${href}"${isCurrent ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
  // Açılır alt menü: başlık bir düğmedir, bağlantılar alt menüdedir (dokunmatik ekranda da çalışır).
  const curKey = current === "product" ? key : current;
  const subLink = (href, label, k) => `<a href="${href}"${curKey === k ? ' aria-current="page"' : ""}>${esc(label)}</a>`;
  const SEP = '<span class="subnav-sep" role="separator"></span>';
  const navGroup = (id, label, groupKeys, links) => {
    const cur = groupKeys.includes(curKey) || (id === "products" && current === "product");
    return `<div class="nav-item" data-nav>
          <button type="button" class="nav-btn${cur ? " is-current" : ""}" aria-expanded="false" aria-controls="sub-${id}">${esc(label)}<svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          <div class="subnav" id="sub-${id}">
            ${links.join("\n            ")}
          </div>
        </div>`;
  };
  const quizLink = subLink(url(lang, "quiz"), QUIZ[lang].title, "quiz");
  const glossaryLink = subLink(url(lang, "glossary"), GLOSSARY[lang].nav, "glossary");
  const nav = [
    navGroup("products", T.nav.products, [], [
      subLink(homeAnchor(lang, "products"), MENU[lang].allProducts, null),
      ...PRODUCTS.map((p) => subLink(url(lang, "product:" + p.id), p.name, "product:" + p.id)),
      SEP, quizLink, glossaryLink
    ]),
    navGroup("routine", T.nav.routine, ["routine"], [
      subLink(url(lang, "routine"), T.routineTitle, "routine"), quizLink
    ]),
    navGroup("faq", T.nav.faq, ["faq", "glossary"], [
      subLink(url(lang, "faq"), T.faqTitle, "faq"), glossaryLink
    ]),
    ...(lang === "tr" ? [navItem(url(lang, "blog"), BLOG.title, current === "blog")] : []),
    navItem(url(lang, "story"), STORY[lang].nav, current === "story"),
    navItem(homeAnchor(lang, "contact"), T.nav.contact)
  ].join("\n        ");
  const suggest = {};
  for (const l of langs) if (l !== lang) suggest[l] = { text: C[l].ui.suggest, go: C[l].ui.suggestGo, close: C[l].ui.dismiss, href: url(l, key) };
  const fontHref = `https://fonts.googleapis.com/css2?${FONT_BASE}${FONT_EXTRA[lang] || ""}&display=swap`;
  const ogAlternates = langs.filter((l) => l !== lang).map((l) => `  <meta property="og:locale:alternate" content="${LANGS[l].locale}">`).join("\n");
  const ld = [organization, ...jsonld].map((o) => `  <script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");

  return `<!doctype html>
<html lang="${lang}" dir="${L.dir}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large">${GSC_VERIFICATION ? `\n  <meta name="google-site-verification" content="${esc(GSC_VERIFICATION)}">` : ""}
  <link rel="canonical" href="${canonical}">
${alternates}
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="The Liva">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:alt" content="${esc(ogImageAlt || title)}">
  <meta property="og:locale" content="${L.locale}">
${ogAlternates}${extraHead}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="theme-color" content="#1d1b19">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/img/icons/icon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/assets/img/icons/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="/assets/css/style.css?v=${ASSET_VERSION}">
${preload}  <link rel="preload" as="style" href="${fontHref}" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="${fontHref}"></noscript>
${ld}
</head>
<body>
  <a class="skip" href="#main">${esc(T.skip)}</a>

  <div class="topbar">
    <div class="wrap topbar-inner">
      <p>${esc(T.topbar)}</p>
      <nav class="lang" aria-label="${esc(T.langLabel)}">${langLinks}</nav>
    </div>
  </div>

  <header class="header">
    <div class="wrap header-inner">
      <a href="${L.prefix}" class="brand" aria-label="The Liva: ${esc(T.home)}">
        <img src="/assets/img/logo.png" alt="The Liva" width="169" height="28">
      </a>
      <nav aria-label="${esc(T.mainMenu)}" class="nav">
        ${nav}
      </nav>
      <a class="icon-link" href="${INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram">${ICON.instagram}</a>
    </div>
  </header>

  <main id="main">
${body}
  </main>

  <footer class="footer">
    <div class="wrap footer-inner">
      <div class="footer-brand">
        <img src="/assets/img/logo-white.png" alt="The Liva" width="169" height="28" loading="lazy">
        <p>${esc(T.footerText)}</p>
      </div>
      <nav aria-label="${esc(T.footerMenu)}" class="footer-nav">
        <a href="${homeAnchor(lang, "products")}">${esc(T.nav.products)}</a>
        <a href="${url(lang, "routine")}">${esc(T.nav.routine)}</a>
        <a href="${url(lang, "faq")}">${esc(T.nav.faq)}</a>${lang === "tr" ? `\n        <a href="${url(lang, "blog")}">${esc(BLOG.title)}</a>` : ""}
        <a href="${url(lang, "glossary")}">${esc(GLOSSARY[lang].nav)}</a>
        <a href="${url(lang, "story")}">${esc(STORY[lang].nav)}</a>
        <a href="${homeAnchor(lang, "contact")}">${esc(T.nav.contact)}</a>
      </nav>
      <nav aria-label="${esc(T.nav.products)}" class="footer-nav footer-products">
${PRODUCTS.map((p) => `        <a href="${url(lang, "product:" + p.id)}">${esc(p.name)}</a>`).join("\n")}
      </nav>
      <div class="footer-contact">
        <a href="mailto:${EMAIL}" dir="ltr">${EMAIL}</a>
        <a href="${INSTAGRAM}" target="_blank" rel="noopener" dir="ltr">@thelivaturkiye</a>
      </div>
    </div>
    <div class="wrap footer-bottom">© <span id="year">2026</span> The Liva. ${esc(T.rights)}
      <nav class="footer-legal" aria-label="${esc(SHOP_UI[lang].legal)}">${LEGAL_KEYS.map((k) => `<a href="${url(lang, "legal:" + k)}">${esc(legalNav(lang, k))}</a>`).join("")}</nav>
    </div>
  </footer>

  <script type="application/json" id="lang-suggest">${JSON.stringify(suggest).replace(/</g, "\\u003c")}</script>
  <script src="/assets/js/main.js?v=${ASSET_VERSION}"></script>${analyticsTag()}
</body>
</html>
`;
}

/* ---------- Shared pieces ---------- */
function productCard(lang, p, headingTag = "h3") {
  const c = C[lang].products[p.id];
  const href = url(lang, "product:" + p.id);
  return `        <article class="card">
          <a class="card-media" href="${href}" tabindex="-1" aria-hidden="true">${(() => { const s = imgs(lang, p)[0]; const set = productSrcset(s); return `<img src="${small(s, 480)}"${set ? ` srcset="${set}" sizes="(max-width: 600px) 45vw, 240px"` : ""} alt="${esc(p.name)}" loading="lazy" width="400" height="600">`; })()}</a>
          <${headingTag}><a href="${href}">${esc(p.name)}</a></${headingTag}>
          <p>${esc(c.short)}</p>
          <div class="actions"><a class="btn" href="${href}">${esc(C[lang].ui.details)}<span class="sr-only">: ${esc(p.name)}</span></a></div>
        </article>`;
}

function helpStrip(lang) {
  const T = C[lang].ui;
  return `    <section class="help">
      <div class="wrap help-inner">
        <div>
          <h2>${esc(T.questions)}</h2>
          <p>${esc(T.questionsText)}</p>
        </div>
        <div class="help-actions">
          <a class="btn" href="${url(lang, "faq")}">${esc(T.nav.faq)}</a>
          <a class="btn btn-outline" href="mailto:${EMAIL}">${esc(T.email)}</a>
        </div>
      </div>
    </section>`;
}

function breadcrumb(lang, items) {
  const T = C[lang].ui;
  const all = [{ name: T.home, href: LANGS[lang].prefix }, ...items];
  const html = `      <nav class="crumbs" aria-label="Breadcrumb"><ol>${all.map((it, i) =>
    i === all.length - 1 ? `<li><span aria-current="page">${esc(it.name)}</span></li>` : `<li><a href="${it.href}">${esc(it.name)}</a></li>`).join("")}</ol></nav>`;
  const ld = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    // Google #bağlantıları yok sayar; "Ürünler" (/#urunler) ana sayfanın kopyası olacağı için yapısal veriye girmez.
    itemListElement: all.filter((it) => !it.href.includes("#")).map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE + it.href }))
  };
  return { html, ld };
}

const ORG_ID = SITE + "/#organization";
const organization = {
  "@context": "https://schema.org", "@type": "Organization", "@id": ORG_ID, name: "The Liva", url: SITE + "/",
  logo: { "@type": "ImageObject", url: SITE + "/assets/img/icons/icon-512.png", width: 512, height: 512 },
  image: SITE + "/assets/img/og/tr.jpg", description: "Aktif içerikli cilt bakım ürünleri: PDRN ve retinal.",
  email: EMAIL, sameAs: [INSTAGRAM],
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: EMAIL, availableLanguage: ["tr", "en"] }
};

/* ---------- Customer reviews ---------- */
// Metinler content/reviews.mjs içinde. Yorumlar başka siteden (Trendyol) alındığı için yapısal veri eklenmez.
const fmtLoc = (lang) => `${lang}-u-nu-latn`;
const fmtMonth = (lang, d) => new Intl.DateTimeFormat(fmtLoc(lang), { month: "long", year: "numeric" }).format(new Date(d + "T12:00:00Z"));
const fmtRating = (lang, r) => new Intl.NumberFormat(fmtLoc(lang), { minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(r);
const fmtCount = (lang, n) => new Intl.NumberFormat(fmtLoc(lang)).format(n);

function reviewCard(lang, r, withProduct) {
  const U = REVIEW_UI[lang];
  const p = byProductId[r.product];
  const text = lang === "tr" ? r.tr : r[lang];
  const meta = [r.name ? U.source : "", fmtMonth(lang, r.date)].filter(Boolean).join(" · ");
  return `          <figure class="review">
            <blockquote><p>${esc(text)}</p></blockquote>
            <figcaption>
              <strong>${esc(r.name || U.anon)}</strong>
              <span>${esc(meta)}</span>${lang === "tr" ? "" : `\n              <span class="review-tr">${esc(U.translated)}</span>`}${withProduct ? `\n              <a class="review-product" href="${url(lang, "product:" + p.id)}">${esc(p.name)}</a>` : ""}
            </figcaption>
          </figure>`;
}

function ratingLine(lang, id) {
  const U = REVIEW_UI[lang];
  const R = RATINGS[id];
  if (!R) return "";
  const r = fmtRating(lang, R.rating);
  return `<p class="rating-line"><span class="stars" role="img" aria-label="${esc(U.stars(r))}" style="--pct:${Math.round((R.rating / 5) * 100)}%"></span> <span>${esc(U.rating(r, fmtCount(lang, R.count)))} <span class="muted">(${esc(U.asOf(fmtMonth(lang, RATINGS_DATE)))})</span></span></p>`;
}

function reviewsHome(lang) {
  const U = REVIEW_UI[lang];
  const picks = PRODUCTS.map((p) => REVIEWS.find((r) => r.product === p.id)).filter(Boolean);
  if (!picks.length) return "";
  return `

    <section id="${lang === "tr" ? "yorumlar" : "reviews"}" class="section reviews">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(U.eyebrow)}</p>
          <h2>${esc(U.title)}</h2>
          <p class="lead">${esc(U.lead)}</p>
        </div>
        <div class="review-grid">
${picks.map((r) => reviewCard(lang, r, true)).join("\n")}
        </div>
        <p class="review-note">${esc(U.note)}</p>
      </div>
    </section>`;
}

function reviewsProduct(lang, id) {
  const U = REVIEW_UI[lang];
  const list = REVIEWS.filter((r) => r.product === id);
  if (!list.length) return "";
  return `
    <section class="section product-reviews" aria-labelledby="reviews-title">
      <div class="wrap">
        <div class="section-head">
          <h2 id="reviews-title">${esc(U.productTitle)}</h2>
          ${ratingLine(lang, id)}
        </div>
        <div class="review-grid">
${list.map((r) => reviewCard(lang, r, false)).join("\n")}
        </div>
        <p class="review-note">${esc(U.note)}</p>
      </div>
    </section>
`;
}

/* ---------- Instagram ---------- */
// Gönderiler tools/instagram.mjs ile content/instagram.json dosyasına indirilir. Liste boşsa bölüm gösterilmez.
const IG_POSTS = (() => {
  try { return JSON.parse(readFileSync(join(ROOT, "content/instagram.json"), "utf8")); } catch { return []; }
})();
const IG_HANDLE = "@" + INSTAGRAM.replace(/\/+$/, "").split("/").pop();

function instagramHome(lang) {
  if (!IG_POSTS.length) return "";
  const U = INSTAGRAM_UI[lang];
  const tiles = IG_POSTS.map((p) => {
    const set = p.img700 ? ` srcset="${p.img} 400w, ${p.img700} 700w" sizes="(max-width: 760px) 50vw, (max-width: 1100px) 33vw, 200px"` : "";
    const label = `${U.open}${p.caption ? ": " + p.caption : ""}`;
    const badge = p.type === "video" ? `<span class="ig-badge" aria-hidden="true">${ICON.play}</span>` : p.type === "album" ? `<span class="ig-badge" aria-hidden="true">${ICON.album}</span>` : "";
    return `          <a class="ig-tile" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">
            <img src="${esc(p.img)}"${set} alt="" loading="lazy" width="320" height="400">${badge}
          </a>`;
  }).join("\n");
  return `

    <section id="instagram" class="section instagram">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(U.eyebrow)}</p>
          <h2>${esc(U.title)}</h2>
          <p class="lead">${esc(U.lead)}</p>
        </div>
        <div class="ig-grid">
${tiles}
        </div>
        <p class="center-link"><a class="btn btn-outline ig-follow" href="${INSTAGRAM}" target="_blank" rel="noopener">${ICON.instagram}<span>${esc(U.follow)}</span> <span class="ig-handle" dir="ltr">${IG_HANDLE}</span></a></p>
      </div>
    </section>`;
}

/* ---------- Pages ---------- */
function homePage(lang) {
  const L = LANGS[lang];
  const T = C[lang].ui;
  const bannerDir = L.banners === "tr" ? "/assets/img/banners/" : "/assets/img/banners/en/";
  const slides = BANNERS.map((b, i) => {
    const src = `${bannerDir}${b.file}.webp`;
    const set = bannerSrcset(src);
    return `          <a class="slide" href="${url(lang, "product:" + b.product)}">
            <img src="${src}"${set ? ` srcset="${set}" sizes="${BANNER_SIZES}"` : ""} alt="${esc(C[lang].bannerAlts[b.file])}" width="1200" height="590"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>
          </a>`;
  }).join("\n");
  const first = `${bannerDir}${BANNERS[0].file}.webp`;
  const preload = `  <link rel="preload" as="image" href="${first}"${bannerSrcset(first) ? ` imagesrcset="${bannerSrcset(first)}" imagesizes="${BANNER_SIZES}"` : ""} fetchpriority="high">\n`;
  const S = SEO[lang].home;
  const body = `    <section class="slider" aria-roledescription="carousel" aria-label="${esc(T.carousel)}" id="slider" data-slide-label="${esc(T.slide)}">
      <h1 class="sr-only">${esc(S.h1)}</h1>
      <div class="slides" id="slides">
${slides}
      </div>
      <button type="button" class="arrow prev" aria-label="${esc(T.prev)}" data-dir="-1">${ICON.prev}</button>
      <button type="button" class="arrow next" aria-label="${esc(T.next)}" data-dir="1">${ICON.next}</button>
      <div class="dots" id="dots" role="group" aria-label="${esc(T.slideChoice)}"></div>
    </section>

    <section class="wrap features" aria-label="${esc(T.features)}">
      <div class="feature">${ICON.heart}<div><strong>${esc(T.f1t)}</strong><span>${esc(T.f1d)}</span></div></div>
      <div class="feature">${ICON.flask}<div><strong>${esc(T.f2t)}</strong><span>${esc(T.f2d)}</span></div></div>
      <div class="feature">${ICON.drop}<div><strong>${esc(T.f3t)}</strong><span>${esc(T.f3d)}</span></div></div>
    </section>

    <section id="${L.anchors.products}" class="section">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(T.productsEyebrow)}</p>
          <h2>${esc(T.productsTitle)}</h2>
          <p class="lead">${esc(T.productsLead)}</p>
        </div>
        <div class="grid">
${PRODUCTS.map((p) => productCard(lang, p)).join("\n")}
        </div>
        <p class="center-link"><a class="btn" href="${url(lang, "quiz")}">${esc(QUIZ[lang].cta)}</a> <a class="btn btn-outline" href="${url(lang, "routine")}">${esc(T.routineTitle)}</a></p>
      </div>
    </section>${reviewsHome(lang)}${instagramHome(lang)}

    <section id="${L.anchors.about}" class="section about">
      <div class="wrap about-inner">
        <div class="about-img">
          <img src="/assets/img/products/retinal-shot/8.webp" alt="" loading="lazy" width="533" height="800">
        </div>
        <div class="about-text">
          <p class="eyebrow">${esc(T.aboutEyebrow)}</p>
          <h2>${esc(T.aboutTitle)}</h2>
          <p>${esc(T.aboutText)}</p>
          <ul class="checks">
${T.aboutList.map((x) => `            <li>${esc(x)}</li>`).join("\n")}
          </ul>
          <p class="about-cta"><a class="btn btn-outline" href="${url(lang, "story")}">${esc(STORY[lang].cta)}</a></p>
        </div>
      </div>
    </section>

    <section id="${L.anchors.contact}" class="section">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(T.contactEyebrow)}</p>
          <h2>${esc(T.contactTitle)}</h2>
          <p class="lead">${esc(T.contactLead)}</p>
        </div>
        <div class="contact-cards">
          <a class="contact-card" href="mailto:${EMAIL}">${ICON.mail}<span class="label">${esc(T.email)}</span><span class="value" dir="ltr">${EMAIL}</span></a>
          <a class="contact-card" href="${INSTAGRAM}" target="_blank" rel="noopener">${ICON.instagramLg}<span class="label">Instagram</span><span class="value" dir="ltr">@thelivaturkiye</span></a>
        </div>
      </div>
    </section>`;
  const website = { "@context": "https://schema.org", "@type": "WebSite", "@id": SITE + "/#website", name: "The Liva", url: SITE + "/", inLanguage: LANG_CODES, publisher: { "@id": ORG_ID } };
  const itemList = {
    "@context": "https://schema.org", "@type": "ItemList", name: T.productsTitle,
    itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + url(lang, "product:" + p.id), name: p.name }))
  };
  return layout(lang, "home", { title: S.title || T.siteTitle, description: S.description || T.metaDescription, body, jsonld: [website, itemList], preload });
}

function productPage(lang, p) {
  const T = C[lang].ui;
  const c = C[lang].products[p.id];
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [
    { name: T.nav.products, href: homeAnchor(lang, "products") },
    { name: p.name, href: url(lang, "product:" + p.id) }
  ]);
  const pimgs = imgs(lang, p);
  const mainAlt = `${p.name}: ${c.short}`;
  const GALLERY_SIZES = "(max-width: 860px) calc(100vw - 48px), 540px";
  const thumbs = pimgs.map((src, i) => `<button type="button" data-src="${src}" data-srcset="${productSrcset(src)}"${i === 0 ? ' aria-current="true"' : ""}><img src="${small(src, 160)}" alt="${esc(p.name)}: ${esc(T.image)} ${i + 1}" loading="lazy" width="56" height="84"></button>`).join("");
  const others = PRODUCTS.filter((o) => o.id !== p.id);
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <article class="wrap pd">
      <div class="pd-gallery" aria-label="${esc(T.gallery)}" role="group">
        <img id="pd-main" src="${pimgs[0]}"${productSrcset(pimgs[0]) ? ` srcset="${productSrcset(pimgs[0])}" sizes="${GALLERY_SIZES}"` : ""} alt="${esc(mainAlt)}" width="533" height="800" fetchpriority="high">
        <div class="pd-thumbs">${thumbs}</div>
      </div>
      <div class="pd-info">
        <p class="eyebrow">${esc(c.short)}</p>
        <h1>${esc(p.name)}</h1>
        <p class="pd-tagline">${esc(c.tagline)}</p>${buyBox(lang, p)}
        <h2>${esc(T.benefits)}</h2>
        <ul>${c.benefits.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <h2>${esc(T.ingredients)}</h2>
        <ul>${c.ingredients.map((x, i) => `<li>${ingredientItem(lang, x, (PRODUCT_TERMS[p.id] || [])[i])}</li>`).join("")}</ul>
        <h2>${esc(T.usage)}</h2>
        <p>${esc(c.usage)}</p>
        <p class="pd-links"><a class="btn btn-outline" href="${url(lang, "routine")}">${esc(T.routineCta)}</a> <a class="text-link" href="${url(lang, "faq")}">${esc(T.faqTitle)}</a> <a class="text-link" href="${url(lang, "glossary")}">${esc(GLOSSARY[lang].pdLink)}</a> <a class="text-link" href="${url(lang, "quiz")}">${esc(QUIZ[lang].pdLink)}</a></p>${(() => {
          const posts = lang === "tr" ? postsSorted.filter((b) => b.products.includes(p.id)) : [];
          return posts.length ? `\n        <h2>${esc(BLOG.relatedPosts)}</h2>\n        <ul class="pd-posts">${posts.map((b) => `<li><a href="${url(lang, "post:" + b.slug)}">${esc(b.title)}</a></li>`).join("")}</ul>` : "";
        })()}
      </div>
    </article>
${reviewsProduct(lang, p.id)}
    <section class="section others">
      <div class="wrap">
        <div class="section-head"><h2>${esc(T.otherProducts)}</h2></div>
        <div class="grid">
${others.map((o) => productCard(lang, o)).join("\n")}
        </div>
      </div>
    </section>

${helpStrip(lang)}`;
  const S = SEO[lang].products[p.id] || {};
  const productLd = {
    "@context": "https://schema.org", "@type": "Product", "@id": SITE + url(lang, "product:" + p.id) + "#product",
    name: p.name, description: S.description || c.tagline, category: c.short.split(" · ")[0],
    image: pimgs.slice(0, 4).map((i) => SITE + i), url: SITE + url(lang, "product:" + p.id),
    brand: { "@type": "Brand", name: "The Liva" }, manufacturer: { "@id": ORG_ID },
    ...(BUY_LINKS[p.id] && PRICES[p.id] ? { offers: {
      "@type": "Offer", url: SITE + url(lang, "product:" + p.id), price: String(PRICES[p.id]), priceCurrency: "TRY",
      availability: "https://schema.org/InStock", itemCondition: "https://schema.org/NewCondition",
      seller: { "@id": ORG_ID },
      shippingDetails: { "@type": "OfferShippingDetails", shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "TRY" }, shippingDestination: { "@type": "DefinedRegion", addressCountry: "TR" } },
      hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: "TR", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 14, returnMethod: "https://schema.org/ReturnByMail", merchantReturnLink: SITE + url(lang, "legal:returns") }
    } } : {})
  };
  return layout(lang, "product:" + p.id, {
    title: S.title || `${p.name}: ${c.short.split(" · ")[0]} | The Liva`,
    description: S.description || `${c.tagline} ${c.benefits.slice(0, 2).join(", ")}.`.slice(0, 300),
    body, jsonld: [productLd, crumbsLd], ogImage: SITE + pimgs[0], ogImageAlt: mainAlt, ogType: "product", current: "product"
  });
}

/* ---------- Satış ve yasal sayfalar ---------- */
const LEGAL_KEYS = ["sales", "returns", "privacy"];
const legalNav = (lang, k) => (LEGAL[lang] ? LEGAL[lang].pages[k].nav : LEGAL_NAV[lang][k]);
const priceText = (lang, n) => new Intl.NumberFormat(lang === "tr" ? "tr-TR" : lang, { style: "currency", currency: "TRY", minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(n);

// Ürün sayfasında fiyat ve "Satın al" düğmesi; iyzico bağlantısı yoksa hiçbir şey eklenmez.
function buyBox(lang, p) {
  const link = BUY_LINKS[p.id];
  if (!link) return "";
  const U = SHOP_UI[lang];
  return `
        <div class="buy">
          <p class="buy-price"><span class="sr-only">${esc(U.price)}: </span><strong>${esc(priceText(lang, PRICES[p.id]))}</strong> <small>${esc(U.vat)}</small></p>
          <a class="btn buy-btn" href="${esc(link)}" target="_blank" rel="noopener">${esc(U.buy)}</a>
          <p class="buy-note">${esc(U.ship)} · ${esc(U.secure)} <a href="${url(lang, "legal:returns")}">${esc(legalNav(lang, "returns"))}</a></p>
        </div>`;
}

function legalPage(lang, k) {
  const T = C[lang].ui;
  const L = LEGAL[lang];
  const P = L.pages[k];
  const href = url(lang, "legal:" + k);
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: P.title, href }]);
  const contact = [SELLER.phone && (lang === "tr" ? "Telefon: " : "Phone: ") + SELLER.phone, (lang === "tr" ? "E-posta: " : "Email: ") + SELLER.email].filter(Boolean).join(" · ");
  const shipping = lang === "tr"
    ? (SHIP_DAYS ? `Siparişler, ödeme onayından sonra ${SHIP_DAYS} iş günü içinde kargoya verilir. ` : "") + "Teslimat süresi, siparişin onaylandığı tarihten itibaren yasal üst sınır olan 30 günü aşamaz."
    : (SHIP_DAYS ? `Orders are handed to the courier within ${SHIP_DAYS} business days of payment confirmation. ` : "") + "Delivery will not exceed the legal maximum of 30 days from order confirmation.";
  const fill = { seller: esc(SELLER.name), address: esc(SELLER.address), taxNo: esc(SELLER.taxNo), email: `<a href="mailto:${SELLER.email}">${SELLER.email}</a>`, contact: contact.replace(SELLER.email, `<a href="mailto:${SELLER.email}">${SELLER.email}</a>`), shipping, returnsUrl: url(lang, "legal:returns") };
  const text = P.body.trim().replace(/\{(\w+)\}/g, (m, n) => { if (!(n in fill)) throw new Error("legal: unknown " + n); return fill[n]; });
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <article class="section page post legal">
      <div class="wrap narrow">
        <header class="post-head">
          <h1>${esc(P.title)}</h1>
          <p class="legal-date">${esc(L.note)}: <time datetime="${LEGAL_DATE}">${new Date(LEGAL_DATE).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" })}</time></p>
        </header>
        <div class="post-body">
${text}
        </div>
        <nav class="legal-links" aria-label="${esc(SHOP_UI[lang].legal)}">${LEGAL_KEYS.filter((x) => x !== k).map((x) => `<a class="text-link" href="${url(lang, "legal:" + x)}">${esc(L.pages[x].title)}</a>`).join(" ")}</nav>
      </div>
    </article>`;
  return layout(lang, "legal:" + k, { title: `${P.title} | The Liva`, description: P.description, body, jsonld: [crumbsLd], langs: LEGAL_LANGS });
}

function faqPage(lang) {
  const T = C[lang].ui;
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: T.faqTitle, href: url(lang, "faq") }]);
  const items = C[lang].faq.map((f, i) => {
    const p = byProductId[FAQ_PRODUCTS[i]];
    const rel = p ? `\n          <p class="faq-product"><a href="${url(lang, "product:" + p.id)}">${esc(p.name)}: ${esc(T.details)}</a></p>` : "";
    return `        <details${i === 0 ? " open" : ""}>
          <summary>${esc(f.q)}</summary>
          <p>${esc(f.a)}</p>${rel}
        </details>`;
  }).join("\n");
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <section class="section page">
      <div class="wrap narrow">
        <div class="section-head">
          <p class="eyebrow">${esc(T.faqEyebrow)}</p>
          <h1>${esc(T.faqTitle)}</h1>
          <p class="lead">${esc(T.faqLead)}</p>
        </div>
        <div class="faq">
${items}
        </div>
      </div>
    </section>

${helpStrip(lang)}`;
  const faqLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: C[lang].faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }))
  };
  return layout(lang, "faq", { title: SEO[lang].faq?.title || `${T.faqTitle} | The Liva`, description: T.faqMeta, body, jsonld: [faqLd, crumbsLd], current: "faq" });
}

function routinePage(lang) {
  const T = C[lang].ui;
  const R = C[lang].routine;
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: T.routineTitle, href: url(lang, "routine") }]);
  const byId = byProductId;
  const steps = (list) => list.map((s, i) => {
    const p = s.product && byId[s.product];
    const media = p
      ? `<a class="step-img" href="${url(lang, "product:" + p.id)}" tabindex="-1" aria-hidden="true"><img src="${small(imgs(lang, p)[0], 160)}" alt="${esc(p.name)}" loading="lazy" width="80" height="120"></a>`
      : `<span class="step-img step-num" aria-hidden="true">${i + 1}</span>`;
    const prod = p ? `<a class="step-product" href="${url(lang, "product:" + p.id)}">${esc(p.name)}</a>` : "";
    return `            <li>${media}<div><span class="step-label">${esc(T.step)} ${i + 1}</span><h3>${esc(s.t)}</h3>${prod}<p>${esc(s.d)}</p></div></li>`;
  }).join("\n");
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <section class="section page">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(T.routineEyebrow)}</p>
          <h1>${esc(T.routineTitle)}</h1>
          <p class="lead">${esc(T.routineLead)}</p>
        </div>
        <div class="routine">
          <section class="routine-col" aria-labelledby="r-morning">
            <h2 id="r-morning">${ICON.sun}${esc(T.morning)}</h2>
            <ol class="steps">
${steps(R.morning)}
            </ol>
          </section>
          <section class="routine-col" aria-labelledby="r-evening">
            <h2 id="r-evening">${ICON.moon}${esc(T.evening)}</h2>
            <ol class="steps">
${steps(R.evening)}
            </ol>
          </section>
        </div>
        <aside class="tips" aria-labelledby="r-tips">
          <h2 id="r-tips">${esc(T.tipsTitle)}</h2>
          <ul class="checks">
${R.tips.map((t) => `            <li>${esc(t)}</li>`).join("\n")}
          </ul>
        </aside>
      </div>
    </section>

${helpStrip(lang)}`;
  return layout(lang, "routine", { title: SEO[lang].routine?.title || `${T.routineTitle} | The Liva`, description: T.routineMeta, body, jsonld: [crumbsLd], current: "routine" });
}

function storyPage(lang) {
  const T = C[lang].ui;
  const S = STORY[lang];
  const href = url(lang, "story");
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: S.nav, href }]);
  const text = S.body.trim().replace(/\{p:([a-z0-9-]+)\}(.*?)\{\/p\}/g, (_, id, name) => {
    if (!byProductId[id]) throw new Error("story: unknown product " + id);
    return `<a href="${url(lang, "product:" + id)}">${name}</a>`;
  });
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <article class="section page post story">
      <div class="wrap narrow">
        <header class="post-head">
          <p class="eyebrow">${esc(T.aboutEyebrow)}</p>
          <h1>${esc(S.title)}</h1>
        </header>
        <div class="post-body">
${text}
        </div>
      </div>
    </article>

    <section class="section others">
      <div class="wrap">
        <div class="section-head"><h2>${esc(T.productsTitle)}</h2></div>
        <div class="grid">
${PRODUCTS.map((p) => productCard(lang, p)).join("\n")}
        </div>
        <p class="center-link"><a class="btn btn-outline" href="${url(lang, "routine")}">${esc(T.routineTitle)}</a></p>
      </div>
    </section>

${helpStrip(lang)}`;
  const aboutLd = {
    "@context": "https://schema.org", "@type": "AboutPage", "@id": SITE + href + "#page", url: SITE + href,
    name: S.title, description: S.description, inLanguage: lang, about: { "@id": ORG_ID }, mainEntity: { "@id": ORG_ID }
  };
  return layout(lang, "story", { title: S.seoTitle, description: S.description, body, jsonld: [aboutLd, crumbsLd], current: "story" });
}

/* ---------- İçerik sözlüğü ---------- */
// Ürün sayfasındaki içerik maddesinin ":" öncesindeki adı, sözlükteki maddeye bağlanır.
function ingredientItem(lang, text, termId) {
  if (!termId) return esc(text);
  if (!GLOSSARY_TERMS.some((t) => t.id === termId)) throw new Error("glossary: unknown term " + termId);
  const i = text.indexOf(":");
  if (i < 0) return esc(text);
  return `<a href="${url(lang, "glossary")}#${termId}">${esc(text.slice(0, i))}</a>${esc(text.slice(i))}`;
}

function glossaryPage(lang) {
  const G = GLOSSARY[lang];
  const href = url(lang, "glossary");
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: G.nav, href }]);
  for (const t of GLOSSARY_TERMS) {
    if (!G.terms[t.id]) throw new Error(`glossary: missing ${t.id} in ${lang}`);
    for (const id of t.products) if (!byProductId[id]) throw new Error("glossary: unknown product " + id);
  }
  const groups = Object.keys(G.groups);
  const jump = groups.map((g) => `          <p class="gl-jump-group">${esc(G.groups[g])}</p>
          <ul>${GLOSSARY_TERMS.filter((t) => t.group === g).map((t) => `<li><a href="#${t.id}">${esc(G.terms[t.id].name)}</a></li>`).join("")}</ul>`).join("\n");
  const term = (t) => {
    const x = G.terms[t.id];
    const post = lang === "tr" && t.post ? POSTS.find((b) => b.slug === t.post) : null;
    if (lang === "tr" && t.post && !post) throw new Error("glossary: unknown post " + t.post);
    return `          <article class="gl-term" id="${t.id}">
            <h3>${esc(x.name)}</h3>
            <p class="gl-aka">${esc(x.aka)}</p>
            <h4>${esc(G.what)}</h4>
            <p>${esc(x.what)}</p>
            <h4>${esc(G.role)}</h4>
            <p>${esc(x.role)}</p>${x.tip ? `
            <p class="gl-tip"><strong>${esc(G.tip)}:</strong> ${esc(x.tip)}</p>` : ""}
            <p class="gl-products"><span>${esc(G.inProducts)}:</span> ${t.products.map((id) => `<a href="${url(lang, "product:" + id)}">${esc(byProductId[id].name)}</a>`).join(", ")}</p>${post ? `
            <p class="gl-more"><a class="text-link" href="${url(lang, "post:" + post.slug)}">${esc(G.readMore)}: ${esc(post.title)}</a></p>` : ""}
          </article>`;
  };
  const sections = groups.map((g) => `        <section class="gl-group" aria-labelledby="gl-${g}">
          <h2 id="gl-${g}">${esc(G.groups[g])}</h2>
${GLOSSARY_TERMS.filter((t) => t.group === g).map(term).join("\n")}
        </section>`).join("\n");
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <section class="section page glossary">
      <div class="wrap narrow">
        <div class="section-head">
          <p class="eyebrow">${esc(G.eyebrow)}</p>
          <h1>${esc(G.title)}</h1>
          <p class="lead">${esc(G.lead)}</p>
        </div>
        <nav class="gl-jump" aria-label="${esc(G.jump)}">
${jump}
        </nav>
${sections}
        <p class="gl-note">${esc(G.disclaimer)}</p>
      </div>
    </section>

    <section class="section others">
      <div class="wrap">
        <div class="section-head"><h2>${esc(C[lang].ui.productsTitle)}</h2></div>
        <div class="grid">
${PRODUCTS.map((p) => productCard(lang, p)).join("\n")}
        </div>
        <p class="center-link"><a class="btn" href="${url(lang, "quiz")}">${esc(QUIZ[lang].cta)}</a> <a class="btn btn-outline" href="${url(lang, "routine")}">${esc(C[lang].ui.routineTitle)}</a></p>
      </div>
    </section>

${helpStrip(lang)}`;
  const setId = SITE + href + "#terms";
  const termSetLd = {
    "@context": "https://schema.org", "@type": "DefinedTermSet", "@id": setId, name: G.title, description: G.description, url: SITE + href, inLanguage: lang,
    hasDefinedTerm: GLOSSARY_TERMS.map((t) => ({
      "@type": "DefinedTerm", "@id": SITE + href + "#" + t.id, name: G.terms[t.id].name, alternateName: G.terms[t.id].aka,
      description: G.terms[t.id].what, url: SITE + href + "#" + t.id, inDefinedTermSet: { "@id": setId }
    }))
  };
  return layout(lang, "glossary", { title: G.seoTitle, description: G.description, body, jsonld: [termSetLd, crumbsLd], current: "glossary" });
}

/* ---------- "Hangi ürün bana uygun?" testi ---------- */
function quizPage(lang) {
  const T = C[lang].ui;
  const Q = QUIZ[lang];
  const href = url(lang, "quiz");
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: Q.nav, href }]);
  if (Q.questions.length !== QUIZ_SCORES.length + 1) throw new Error("quiz: question count mismatch in " + lang);
  const steps = Q.questions.map((qq, i) => `          <div class="quiz-step" role="group" aria-labelledby="quiz-q${i + 1}" data-step="${i}"${i ? " hidden" : ""}>
            <h2 id="quiz-q${i + 1}" tabindex="-1">${esc(qq.q)}</h2>
            <div class="quiz-options">
${qq.a.map((a, j) => `              <button type="button" class="quiz-option" data-q="${i}" data-a="${j}" aria-pressed="false">${esc(a)}</button>`).join("\n")}
            </div>
          </div>`).join("\n");
  const data = {
    scores: QUIZ_SCORES, steps: QUIZ_STEPS, sensitive: QUIZ_SENSITIVE, tie: QUIZ_TIE, routine: url(lang, "routine"),
    t: { progress: Q.progress, resultEyebrow: Q.resultEyebrow, match: Q.match, also: Q.also, details: Q.details, routine: Q.routine, retake: Q.retake, retinalNote: Q.retinalNote, sensitiveNote: Q.sensitiveNote, note: Q.note },
    products: Object.fromEntries(PRODUCTS.map((p) => [p.id, { name: p.name, url: url(lang, "product:" + p.id), img: small(imgs(lang, p)[0], 480), short: C[lang].products[p.id].short, why: Q.why[p.id] }]))
  };
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <section class="section page quiz-page">
      <div class="wrap narrow">
        <div class="section-head">
          <p class="eyebrow">${esc(Q.eyebrow)}</p>
          <h1>${esc(Q.title)}</h1>
          <p class="lead">${esc(Q.lead)}</p>
        </div>
        <div class="quiz" id="quiz" hidden>
          <div class="quiz-top">
            <p class="quiz-progress" id="quiz-progress"></p>
            <div class="quiz-bar" aria-hidden="true"><span id="quiz-bar"></span></div>
          </div>
${steps}
          <button type="button" class="text-link quiz-back" id="quiz-back" hidden>${esc(Q.back)}</button>
          <div class="quiz-result" id="quiz-result" hidden></div>
        </div>
        <noscript><p class="post-note">${esc(Q.noscript)}</p></noscript>
      </div>
    </section>

    <section class="section others">
      <div class="wrap">
        <div class="section-head"><h2>${esc(T.productsTitle)}</h2></div>
        <div class="grid">
${PRODUCTS.map((p) => productCard(lang, p)).join("\n")}
        </div>
      </div>
    </section>

${helpStrip(lang)}
    <script type="application/json" id="quiz-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
  const pageLd = {
    "@context": "https://schema.org", "@type": "WebPage", "@id": SITE + href + "#page", url: SITE + href,
    name: Q.title, description: Q.description, inLanguage: lang, publisher: { "@id": ORG_ID }
  };
  const extraHead = `\n  <link rel="stylesheet" href="/assets/css/quiz.css?v=${ASSET_VERSION}">\n  <script src="/assets/js/quiz.js?v=${ASSET_VERSION}" defer></script>`;
  return layout(lang, "quiz", { title: Q.seoTitle, description: Q.description, body, jsonld: [pageLd, crumbsLd], extraHead, current: "quiz" });
}

/* ---------- Blog (yalnızca TR) ---------- */
const MONTHS_TR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const dateTr = (d) => { const [y, m, g] = d.split("-").map(Number); return `${g} ${MONTHS_TR[m - 1]} ${y}`; };
const readMinutes = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 180));
const postsSorted = [...POSTS].sort((a, b) => b.date.localeCompare(a.date));

function postCard(p, headingTag = "h2") {
  const href = url("tr", "post:" + p.slug);
  const set = productSrcset(p.image);
  return `        <article class="post-card">
          <a class="post-card-media" href="${href}" tabindex="-1" aria-hidden="true"><img src="${small(p.image, 480)}"${set ? ` srcset="${set}" sizes="(max-width: 600px) 90vw, 360px"` : ""} alt="" loading="lazy" width="400" height="600"></a>
          <div class="post-card-text">
            <p class="post-meta"><time datetime="${p.date}">${dateTr(p.date)}</time> · ${readMinutes(p.body)} ${esc(BLOG.minRead)}</p>
            <${headingTag}><a href="${href}">${esc(p.title)}</a></${headingTag}>
            <p>${esc(p.description)}</p>
            <a class="text-link" href="${href}">${esc(BLOG.readMore)}<span class="sr-only">: ${esc(p.title)}</span></a>
          </div>
        </article>`;
}

function blogIndexPage() {
  const lang = "tr";
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: BLOG.title, href: url(lang, "blog") }]);
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <section class="section page">
      <div class="wrap">
        <div class="section-head">
          <p class="eyebrow">${esc(BLOG.eyebrow)}</p>
          <h1>${esc(BLOG.h1)}</h1>
          <p class="lead">${esc(BLOG.lead)}</p>
        </div>
        <div class="post-list">
${postsSorted.map((p) => postCard(p)).join("\n")}
        </div>
      </div>
    </section>

${helpStrip(lang)}`;
  const blogLd = {
    "@context": "https://schema.org", "@type": "Blog", "@id": SITE + url(lang, "blog") + "#blog", name: BLOG.h1, url: SITE + url(lang, "blog"),
    inLanguage: "tr", publisher: { "@id": ORG_ID },
    blogPost: postsSorted.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: SITE + url(lang, "post:" + p.slug), datePublished: p.date }))
  };
  return layout(lang, "blog", { title: BLOG.seoTitle, description: BLOG.description, body, jsonld: [blogLd, crumbsLd], current: "blog", langs: ["tr"] });
}

function postPage(p) {
  const lang = "tr";
  const href = url(lang, "post:" + p.slug);
  const { html: crumbs, ld: crumbsLd } = breadcrumb(lang, [{ name: BLOG.title, href: url(lang, "blog") }, { name: p.title, href }]);
  const related = p.products.map((id) => byProductId[id]).filter(Boolean);
  const others = postsSorted.filter((o) => o.slug !== p.slug).slice(0, 3);
  const updated = p.updated || p.date;
  const body = `    <div class="wrap">
${crumbs}
    </div>
    <article class="section page post">
      <div class="wrap narrow">
        <header class="post-head">
          <p class="eyebrow">${esc(BLOG.eyebrow)}</p>
          <h1>${esc(p.title)}</h1>
          <p class="post-meta">${esc(BLOG.published)}: <time datetime="${p.date}">${dateTr(p.date)}</time> · ${readMinutes(p.body)} ${esc(BLOG.minRead)}</p>
        </header>
        <div class="post-body">
${p.body.trim()}
        </div>
        <p class="post-note">${esc(BLOG.disclaimer)}</p>
      </div>
    </article>
${related.length ? `
    <section class="section others">
      <div class="wrap">
        <div class="section-head"><h2>${esc(BLOG.related)}</h2></div>
        <div class="grid">
${related.map((o) => productCard(lang, o)).join("\n")}
        </div>
      </div>
    </section>
` : ""}
    <section class="section post-more">
      <div class="wrap">
        <div class="section-head"><h2>${esc(BLOG.morePosts)}</h2></div>
        <div class="post-list">
${others.map((o) => postCard(o, "h3")).join("\n")}
        </div>
        <p class="center-link"><a class="btn btn-outline" href="${url(lang, "blog")}">${esc(BLOG.allPosts)}</a></p>
      </div>
    </section>

${helpStrip(lang)}`;
  const articleLd = {
    "@context": "https://schema.org", "@type": "BlogPosting", "@id": SITE + href + "#article",
    headline: p.title, description: p.description, image: [SITE + p.image], inLanguage: "tr",
    datePublished: p.date, dateModified: updated, mainEntityOfPage: SITE + href,
    author: { "@type": "Organization", "@id": ORG_ID, name: "The Liva", url: SITE + "/" },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE + url(lang, "blog") + "#blog" },
    mentions: related.map((r) => ({ "@type": "Product", name: r.name, url: SITE + url(lang, "product:" + r.id) }))
  };
  const extraHead = `\n  <meta property="article:published_time" content="${p.date}">\n  <meta property="article:modified_time" content="${updated}">`;
  return layout(lang, "post:" + p.slug, {
    title: p.seoTitle || `${p.title} | The Liva`, description: p.description, body, jsonld: [articleLd, crumbsLd],
    ogImage: SITE + p.image, ogImageAlt: p.title, ogType: "article", current: "blog", langs: ["tr"], extraHead
  });
}

function notFoundPage() {
  const links = LANG_CODES.map((l) => `<a href="${LANGS[l].prefix}" lang="${l}">${esc(C[l].ui.backHome)}</a>`).join("");
  return `<!doctype html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(C.tr.ui.notFoundTitle)} · ${esc(C.en.ui.notFoundTitle)} | The Liva</title>
  <meta name="robots" content="noindex">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/assets/img/icons/icon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?${FONT_BASE}&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/css/style.css?v=${ASSET_VERSION}">
</head>
<body>
  <main class="notfound">
    <a href="/"><img src="/assets/img/logo.png" alt="The Liva" width="169" height="28"></a>
    <p class="eyebrow">404</p>
    <h1>${esc(C.tr.ui.notFoundTitle)}</h1>
    <p>${esc(C.tr.ui.notFoundText)}</p>
    <p lang="en" class="muted">${esc(C.en.ui.notFoundTitle)}. ${esc(C.en.ui.notFoundText)}</p>
    <nav class="notfound-links" aria-label="Language">${links}</nav>
  </main>${analyticsTag()}
</body>
</html>
`;
}

/* ---------- Write files ---------- */
const written = [];
function out(path, html) {
  const file = join(ROOT, path.replace(/^\//, ""), path.endsWith("/") ? "index.html" : "");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  written.push(path);
}

// Eski üretilmiş dil klasörlerini temizle (kök hariç).
for (const l of LANG_CODES) {
  const L = LANGS[l];
  if (L.prefix !== "/") { const d = join(ROOT, L.prefix); if (existsSync(d)) rmSync(d, { recursive: true }); }
  else for (const part of [L.product, L.faq, L.routine, STORY[l].slug, QUIZ[l].slug, GLOSSARY[l].slug, "blog", ...Object.values(LEGAL[l].pages).map((x) => x.slug)]) { const d = join(ROOT, part); if (existsSync(d)) rmSync(d, { recursive: true }); }
}

const sitemapUrls = [];
for (const lang of LANG_CODES) {
  const pages = [["home", homePage(lang)], ["routine", routinePage(lang)], ["faq", faqPage(lang)], ["story", storyPage(lang)], ["quiz", quizPage(lang)], ["glossary", glossaryPage(lang)],
    ...PRODUCTS.map((p) => ["product:" + p.id, productPage(lang, p)])];
  for (const [key, html] of pages) {
    out(url(lang, key), html);
    if (lang === LANG_CODES[0]) sitemapUrls.push(key);
  }
}
out("/404.html", notFoundPage());

// Yasal sayfalar: yalnızca TR ve EN.
for (const lang of LEGAL_LANGS) for (const k of LEGAL_KEYS) out(url(lang, "legal:" + k), legalPage(lang, k));

// Blog: yalnızca Türkçe; sitemap'te tek dil olarak yer alır.
out(url("tr", "blog"), blogIndexPage());
for (const p of POSTS) out(url("tr", "post:" + p.slug), postPage(p));
const blogUrls = [["blog", postsSorted[0]?.date], ...postsSorted.map((p) => ["post:" + p.slug, p.updated || p.date])];

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapUrls.flatMap((key) => LANG_CODES.map((lang) => `  <url>
    <loc>${SITE}${url(lang, key)}</loc>
    <lastmod>${today}</lastmod>
${LANG_CODES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${url(l, key)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${url("tr", key)}"/>
  </url>`)).join("\n")}
${LEGAL_KEYS.flatMap((k) => LEGAL_LANGS.map((lang) => `  <url>
    <loc>${SITE}${url(lang, "legal:" + k)}</loc>
    <lastmod>${LEGAL_DATE}</lastmod>
${LEGAL_LANGS.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE}${url(l, "legal:" + k)}"/>`).join("\n")}
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${url("tr", "legal:" + k)}"/>
  </url>`)).join("\n")}
${blogUrls.map(([key, mod]) => `  <url>
    <loc>${SITE}${url("tr", key)}</loc>
    <lastmod>${mod || today}</lastmod>
  </url>`).join("\n")}
</urlset>
`;
writeFileSync(join(ROOT, "sitemap.xml"), sitemap);
writeFileSync(join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /content/\nDisallow: /tools/\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`${written.length} sayfa, sitemap.xml (${sitemapUrls.length * LANG_CODES.length + blogUrls.length} adres) ve robots.txt üretildi.`);
