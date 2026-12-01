# Restaurant El Bouchra — QR Menu Website Specification

**File:** `el-bouchra-menu-spec.md`  
**Project:** Mobile-first, static QR-code menu for Restaurant El Bouchra  
**Location:** L'Asilis / Lasilis (لاسيليس), Ouargla, Algeria  
**Primary audience:** Customers scanning a table QR code on a smartphone  
**Implementation target:** Plain HTML, CSS, and JavaScript; no backend and no mandatory framework

---

## 1. Project brief

Build a polished, fast, easy-to-use digital menu for **Restaurant El Bouchra (مطعم البشرى)**. The site is opened primarily from a QR code, so the first screen must quickly communicate the restaurant identity and let customers find dishes and prices with minimal scrolling or tapping.

The implementation must separate **menu content/data** from **presentation/design**. The owner must be able to add, edit, hide, reorder, or categorize menu items by changing a data file, without editing the HTML structure or CSS. The design must remain reusable if the restaurant later adds new dishes, sections, languages, prices, photos, promotions, or availability states.

Do not invent missing menu items, prices, ingredients, dietary claims, opening hours, delivery fees, or social URLs. Use clearly marked TODOs for anything that needs owner confirmation.

### Success criteria

- Looks professional on common Android and iPhone screen sizes.
- Loads quickly on mobile data and remains usable on a weak connection.
- Shows every supplied item and price accurately.
- Makes Arabic readable right-to-left and French/English readable left-to-right.
- Makes prices in Algerian dinars unmistakable (`DA`).
- Offers one-tap phone and WhatsApp actions.
- Has simple category navigation, search, and a clear empty state.
- Can be deployed as a static site on GitHub Pages, Netlify, Vercel, or any static host.
- Can be maintained by editing structured data rather than rewriting page markup.

---

## 2. Brand identity and content

### Canonical brand details

| Field | Value |
|---|---|
| English/French display name | Restaurant El Bouchra |
| Short name | El Bouchra |
| Arabic name | مطعم البشرى |
| Since | 2025 |
| Tagline | كلنا بشرى... كلكم بشرى |
| Location | لاسيليس - ورقلة |
| Location in Latin script | Lasilis, Ouargla, Algeria |
| Phone, displayed | 07 70 42 44 39 |
| Phone, normalized for links | `+213770424439` |
| WhatsApp link target | `https://wa.me/213770424439` |
| Instagram/social handle | `@elbouchra_restaurant` |
| Menu language priority | French dish names, Arabic translations where supplied; Arabic/French interface labels; English may be added as a third UI language |
| Instagram profile | TODO: confirm exact public profile URL before linking |
| Facebook profile | TODO: confirm exact public profile URL before linking |
| TikTok profile | TODO: confirm exact public profile URL before linking |

**Social-handle rule:** Use `@elbouchra_restaurant` consistently. The printed menu footer appears to contain a typo (`ELBOUCHRA_RESTURANT`); do not reproduce that typo. Do not guess social profile URLs: use the handle as text until the owner confirms the exact links.

### Visual direction

Use the supplied circular logo as the primary brand reference:
- Black/dark charcoal circular field with white lettering and borders.
- Yellow/gold stars and food illustrations.
- Strong, recognizable circular badge.
- Warm red accent inspired by the printed menu heading: `#C8232C` (or a visually similar deep restaurant red).
- Warm off-white/light background, charcoal text, restrained gold/yellow details.
- Provide a dark-mode-friendly palette or ensure all text and controls remain high-contrast in dim restaurant lighting.

Suggested CSS tokens (adjust only if needed for contrast/accessibility):

```css
:root {
  --color-brand-red: #C8232C;
  --color-ink: #191919;
  --color-ink-soft: #55504B;
  --color-paper: #FFFDF8;
  --color-surface: #FFFFFF;
  --color-surface-muted: #F4F0E9;
  --color-gold: #F4D21F;
  --color-border: #E7E0D6;
  --color-success: #287A4B;
  --color-focus: #245CC5;
  --radius-card: 18px;
  --radius-pill: 999px;
  --content-max: 760px;
}
```

Do not make the entire page black. Keep the menu clean and appetizing, with the logo and dark/gold identity used as accents. Red should identify section headings and important active states, not overwhelm the interface.

### Logo and photo assets

Suggested assets:

```text
assets/
  logo.png                 # supplied circular El Bouchra logo
  dishes/
    salade-saison.webp     # optional owner-supplied photo
    ...
  social/
    og-menu.jpg            # optional social-sharing preview
```

Use the supplied logo if it is available in the project folder. Do not redraw or replace it unnecessarily. If no food photo is available for a dish, show a consistent neutral placeholder or omit the image area; never use unrelated stock food photography as if it were the restaurant's food.

---

## 3. Static architecture and project structure

Recommended structure:

```text
el-bouchra-menu/
├── index.html
├── styles.css
├── app.js
├── data/
│   └── menu.js             # or menu.json; the single source of truth
├── assets/
│   ├── logo.png
│   └── dishes/
│       └── ...
├── README.md
└── el-bouchra-menu-spec.md
```

### Responsibilities

- `index.html`: semantic page shell, metadata, accessible landmarks, empty mount points. Avoid hardcoding individual dishes in the HTML.
- `styles.css`: all layout, colors, typography, responsive behavior, focus states, sticky navigation, and RTL-aware styling.
- `app.js`: render the menu from the data source; category filtering; search; language selection if implemented; quick-action links; empty states.
- `data/menu.js` or `data/menu.json`: all menu sections, items, translations, prices, ordering, and availability. This is the only file the owner should normally need to edit to update the menu.
- `assets/`: logo and optional restaurant-owned food photos.

A small vanilla-JavaScript implementation is preferred. No React, build step, database, server, API, account system, or heavy UI dependency is required. If using `fetch()` to load JSON, document that local testing must run through a local static server rather than opening the file directly with `file://`. An alternative is to keep the data in `menu.js` and load it with a normal script tag, which works more simply for basic static hosting.

### Data/presentation separation — mandatory

Treat the menu data as content, not as HTML. The renderer should create cards from the data model. Do not write one custom HTML block per dish.

Adding a dish must require only adding an object to the relevant category array. Adding a category must require only adding a category object. The renderer must automatically create its category tab and menu section.

Recommended data model:

```js
const restaurant = {
  name: {
    fr: "Restaurant El Bouchra",
    en: "Restaurant El Bouchra",
    ar: "مطعم البشرى"
  },
  tagline: {
    ar: "كلنا بشرى... كلكم بشرى"
  },
  since: 2025,
  location: {
    ar: "لاسيليس - ورقلة",
    fr: "Lasilis, Ouargla",
    en: "Lasilis, Ouargla, Algeria"
  },
  phoneDisplay: "07 70 42 44 39",
  phoneE164: "+213770424439",
  whatsappUrl: "https://wa.me/213770424439",
  social: {
    handle: "@elbouchra_restaurant",
    instagramUrl: null,
    facebookUrl: null,
    tiktokUrl: null
  }
};

const menu = [
  {
    id: "entrees",
    title: { fr: "Entrées", en: "Starters", ar: "المقبلات" },
    groups: [
      {
        id: "entrees-froides",
        title: { fr: "Entrées Froides", en: "Cold Starters", ar: "مقبلات باردة" },
        items: [
          {
            id: "salade-saison",
            name: { fr: "Salade Saison" },
            description: {},
            price: 350,
            currency: "DA",
            image: null,
            available: true
          }
        ]
      }
    ]
  }
];
```

Keep all prices as integer numbers in the data. Format them at render time, for example `350 DA` or `1 300 DA`. Do not store formatted price strings as the numeric source of truth. Do not add currency conversion.

---

## 4. Mobile QR-code user experience

### First screen / header

At the top of the page show:
1. Compact circular restaurant logo.
2. `Restaurant El Bouchra` and `مطعم البشرى`.
3. Tagline: `كلنا بشرى... كلكم بشرى`.
4. Location: `لاسيليس - ورقلة`.
5. A small, clear label such as `Menu / القائمة`.

Keep the header compact so that menu categories and dishes appear quickly. Avoid a large hero image or autoplay video.

### Category navigation

- Render category tabs dynamically from the menu data.
- Use horizontally scrollable pill buttons on narrow screens.
- Keep the category row sticky below the header, with a subtle background and border/shadow so it remains legible while scrolling.
- Buttons must be large enough for thumbs (target at least 44 × 44 CSS pixels).
- Active category must be visually distinct using the brand red.
- Tapping a category should scroll to its section smoothly, while respecting reduced-motion preferences.
- Do not let sticky controls cover section headings; use `scroll-margin-top`.
- Category labels should support Arabic and French.

Initial categories:
- Entrées / المقبلات
- Saveurs Confort / أطباق مريحة
- Le Cœur de Menu / الأطباق الرئيسية

### Search and filters

- Add a compact search input with a clear button.
- Search French, English, and Arabic names/description text when available.
- Search must not depend on case or accents; normalize text where practical.
- Filtering should preserve category grouping and show a helpful “No dishes found” message.
- Optional future filters (only when owner supplies accurate data): vegetarian, spicy, popular, new, or available now. Do not invent dietary tags.

### Dish cards

Each dish card should show:
- Dish name, in French as the primary name.
- Arabic translation beneath or beside it only where supplied.
- Price prominently, always with `DA`.
- Optional dish photo, only if a restaurant-owned or approved photo exists.
- Optional description only when supplied and verified.

Keep cards compact and scannable. Do not fabricate ingredients or descriptions from dish names.

### Arabic and French/English text direction

- Set the document language appropriately and use `dir="ltr"` for the overall page if French is the default.
- Wrap Arabic names and descriptions in elements with `lang="ar" dir="rtl"`.
- Use CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start`) instead of left/right assumptions.
- Ensure mixed Arabic/French price lines do not reorder unexpectedly; isolate prices with `dir="ltr"` and `unicode-bidi: isolate`.
- Use a legible Arabic web font with a sensible system fallback. If loading a remote font, make it optional and retain a good local fallback so the site remains usable offline/with weak connectivity.

### Quick-action bar

Provide a compact action area, preferably fixed to the bottom on mobile with enough safe-area padding:
- **Call:** `tel:+213770424439`, visible label `07 70 42 44 39`.
- **WhatsApp:** `https://wa.me/213770424439`.
- **Instagram:** show `@elbouchra_restaurant`; make it clickable only after the exact profile URL is confirmed.
- Optional Facebook/TikTok links only after URLs are confirmed.

The fixed bar must not obscure menu content. Add bottom padding to the page equal to the bar height plus the device safe-area inset. Use `env(safe-area-inset-bottom)`. On wider screens, the action area can become a normal compact footer or remain a restrained floating action area.

---

## 5. Accessibility, performance, and technical requirements

- Semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Keyboard-operable category tabs, search, and action links.
- Visible focus states and accessible labels for icon-only buttons.
- Sufficient color contrast; do not communicate active/available state by color alone.
- Respect `prefers-reduced-motion`.
- Responsive layout beginning at small phone widths (320 CSS px).
- Avoid layout shifts: reserve image aspect ratios and dimensions.
- Compress images to WebP/AVIF where practical; include width/height or aspect ratio.
- Lazy-load below-the-fold dish images.
- No autoplay media, trackers, unnecessary analytics, or large libraries.
- Keep JavaScript small and defensive; handle missing optional image/social URLs gracefully.
- Include page title, description, theme color, and a suitable Open Graph preview.
- Add a favicon derived from the supplied logo if practical.
- QR code should point to the final deployed HTTPS URL. The QR code itself can be generated separately after deployment; do not hardcode a temporary/local URL.

---

## 6. Complete menu data — source of truth

The following menu content and prices were supplied for this specification. Preserve every listed price exactly. Where spelling is normalized for presentation, retain the original wording in `sourceName` so the owner can approve it.

**Data rules**
- Prices are Algerian dinars (`DA`).
- `price` is an integer.
- `name.fr` is the display name.
- `name.ar` is present only where an Arabic equivalent was supplied.
- `sourceName` records source spelling where it differs from the cleaned display spelling.
- `status: "needs-confirmation"` marks uncertain content. Do not display TODO placeholders as purchasable menu items to customers.

```js
export const menu = [
  {
    id: "entrees",
    title: { fr: "Entrées", en: "Starters", ar: "المقبلات" },
    groups: [
      {
        id: "entrees-froides",
        title: { fr: "Entrées Froides", en: "Cold Starters", ar: "مقبلات باردة" },
        items: [
          { id: "salade-saison", name: { fr: "Salade Saison" }, price: 350, currency: "DA", available: true },
          { id: "salade-tomate-thon", name: { fr: "Salade Tomate au Thon" }, price: 500, currency: "DA", available: true },
          { id: "salade-cesar", name: { fr: "Salade Cesar" }, price: 600, currency: "DA", available: true, sourceName: "Salade Cesar" },
          { id: "la-nicoise", name: { fr: "La Niçoise" }, price: 600, currency: "DA", available: true },
          { id: "salade-croustilles-camembert", name: { fr: "Salade de Croustilles de Camembert" }, price: 850, currency: "DA", available: true },
          { id: "salade-assiette-fromage", name: { fr: "Salade Assiette de Fromage" }, sourceName: "Salade Assiette de Froumage", price: 900, currency: "DA", available: true, noteForOwner: "Spelling normalized from Froumage to Fromage; confirm preferred menu spelling." },
          { id: "salade-el-bouchra", name: { fr: "Salade El Bouchra" }, price: 1000, currency: "DA", available: true }
        ]
      },
      {
        id: "entrees-chaudes",
        title: { fr: "Entrées Chaudes", en: "Warm Starters", ar: "مقبلات ساخنة" },
        items: [
          { id: "duo-bourek", name: { fr: "Duo Bourek" }, price: 300, currency: "DA", available: true },
          {
            id: "hidden-starter-todo",
            name: { fr: "[TODO: Verify hidden item & price]" },
            price: null,
            currency: "DA",
            status: "needs-confirmation",
            displayToCustomers: false,
            noteForOwner: "One line between Duo Bourek and Omlette Froumage is obscured/crossed out in the supplied source. Confirm its exact name and price, or confirm that it should be omitted."
          },
          { id: "omelette-fromage", name: { fr: "Omelette Fromage" }, sourceName: "Omlette Froumage", price: 400, currency: "DA", available: true, noteForOwner: "Spelling normalized; confirm preferred spelling." },
          { id: "omelette-chef", name: { fr: "Omelette de Chef" }, price: 600, currency: "DA", available: true }
        ]
      }
    ]
  },
  {
    id: "saveurs-confort",
    title: { fr: "Saveurs Confort", en: "Comfort Classics", ar: "أطباق مريحة" },
    groups: [
      {
        id: "pasta",
        title: { fr: "Pâtes", en: "Pasta", ar: "المعكرونة" },
        items: [
          { id: "alfredo", name: { fr: "Alfredo" }, price: 650, currency: "DA", available: true },
          { id: "bolognaise", name: { fr: "Bolognaise" }, price: 750, currency: "DA", available: true },
          { id: "pasta-4-fromages", name: { fr: "Pasta 4 Fromages" }, sourceName: "Pasta 4 Froumage", price: 800, currency: "DA", available: true, noteForOwner: "Spelling normalized from Froumage to Fromage; confirm preferred spelling." }
        ]
      },
      {
        id: "gratin",
        title: { fr: "Gratin", en: "Gratin", ar: "غراتان" },
        items: [
          { id: "gratin-poulet", name: { fr: "Gratin Poulet" }, price: 550, currency: "DA", available: true },
          { id: "gratin-viande", name: { fr: "Gratin Viande" }, price: 650, currency: "DA", available: true },
          { id: "gratin-mixte", name: { fr: "Gratin Mixte" }, price: 700, currency: "DA", available: true }
        ]
      }
    ]
  },
  {
    id: "coeur-de-menu",
    title: { fr: "Le Cœur de Menu", en: "Main Courses", ar: "الأطباق الرئيسية" },
    groups: [
      {
        id: "volaille",
        title: { fr: "Volaille", en: "Poultry", ar: "دجاج" },
        items: [
          { id: "supreme-poulet-grille", name: { fr: "Suprême de Poulet Grillé", ar: "شريحة دجاج مشوي" }, sourceName: "Supreme de Poulet Grillé", price: 900, currency: "DA", available: true },
          { id: "poulet-florentine", name: { fr: "Poulet à la Florentine", ar: "دجاج صلصة السبانخ والجبن" }, sourceName: "Poulet a la Florentine", price: 950, currency: "DA", available: true },
          { id: "chicken-crispers-tartare", name: { fr: "Chicken Crispers aux Sauce Tartare" }, sourceName: "Chiken Crispers aux Sauce Tartare", price: 1200, currency: "DA", available: true, noteForOwner: "Spelling normalized from Chiken to Chicken; preserve intended wording pending owner approval." },
          { id: "escalope-milanaise", name: { fr: "Escalope à la Milanaise", ar: "شريحة دجاج مقرمش على الطريقة الإيطالية" }, sourceName: "Escalope à la Milanaise", price: 1300, currency: "DA", available: true },
          { id: "poulet-creme-champignon", name: { fr: "Poulet à la Crème Champignon", ar: "دجاج بكريمة الفطر" }, sourceName: "Poulet à la Crème Champignon", price: 1300, currency: "DA", available: true },
          { id: "cordon-bleu", name: { fr: "Cordon Bleu", ar: "دجاج محشو بالجبن الذائب و مغطى بطبقة مقرمشة" }, sourceName: "Cordon Blue", price: 1350, currency: "DA", available: true, noteForOwner: "Spelling normalized from Cordon Blue to Cordon Bleu; confirm with owner." }
        ]
      }
    ]
  }
];
```

**Important implementation note:** The data block above is illustrative JavaScript data for the site. Ensure the final implementation has no duplicate object keys; merge each dish's `name` translations into one `name` object exactly as intended. The poultry items with Arabic translations must retain both `fr` and `ar` keys. The renderer must skip items where `displayToCustomers` is `false` or `status` is `"needs-confirmation"`.

---

## 7. Suggested rendering and interaction behavior

1. Load restaurant metadata and menu data from the data module.
2. Render the brand header.
3. Render search and category pills from the category array.
4. Render each category, subgroup, and visible item.
5. For each dish, display the French name, supplied Arabic translation if present, and formatted integer price.
6. Search across all available localized names and descriptions.
7. When a category pill is selected, update the active pill and scroll to that section.
8. Make phone and WhatsApp links work with native mobile apps.
9. Hide optional social buttons if their URLs are not configured; keep the handle visible as text.
10. Handle missing photos by using a consistent CSS placeholder.
11. If no items match a search, show a friendly bilingual empty state.

### Price formatting

Use `Intl.NumberFormat` where supported, or a small formatter that groups thousands with spaces. Always append `DA` and isolate the price as LTR:

```js
function formatPrice(price) {
  return `${new Intl.NumberFormat("fr-FR").format(price)} DA`;
}
```

### Example accessible dish card

```html
<article class="dish-card">
  <div class="dish-card__content">
    <h3 class="dish-card__name">Suprême de Poulet Grillé</h3>
    <p class="dish-card__arabic" lang="ar" dir="rtl">شريحة دجاج مشوي</p>
  </div>
  <p class="dish-card__price" dir="ltr">900 DA</p>
</article>
```

---

## 8. Deployment and QR code

- The site must be deployable as a static directory without a backend.
- Include a short `README.md` with local preview and deployment instructions.
- Test the deployed HTTPS URL on at least one Android phone and one iPhone if available.
- Generate the final QR code only after the permanent URL is chosen.
- Test QR scanning from a printed sample at normal table distance and under typical restaurant lighting.
- The QR should open directly to the menu homepage, not to a login, app-install page, or temporary preview.

---

## 9. Owner confirmation checklist

Before calling the menu final, confirm:

- [ ] Exact hidden/crossed-out warm starter between Duo Bourek and Omlette Froumage: name and price, or confirm it should be removed.
- [ ] Confirm spelling preference for `Fromage` versus the printed `Froumage` in the salad and pasta names.
- [ ] Confirm `Omlette Froumage` should be displayed as `Omelette Fromage`.
- [ ] Confirm `Chiken Crispers aux Sauce Tartare` wording; suggested cleaned spelling is `Chicken Crispers aux Sauce Tartare`.
- [ ] Confirm `Cordon Blue` should be `Cordon Bleu`.
- [ ] Confirm whether the restaurant wants French only, Arabic + French, or Arabic + French + English interface labels.
- [ ] Confirm whether Arabic translations are needed for the remaining dishes; currently only the poultry translations supplied above are included.
- [ ] Confirm all supplied prices are current and tax/service treatment does not need a note.
- [ ] Confirm exact Instagram, Facebook, and TikTok profile URLs. Use `@elbouchra_restaurant` as the clean handle.
- [ ] Confirm whether the restaurant wants to display delivery details, opening hours, address pin/map link, or ordering instructions.
- [ ] Obtain approved food photos and confirm which dish each photo represents.
- [ ] Confirm whether any dishes may be temporarily unavailable; use `available: false` to hide or label them.
- [ ] Confirm whether additional menu pages/sections exist and provide clear photos of every page.

---

## 10. Source material and scope notes

The supplied reference images show:
- The circular El Bouchra logo and restaurant identity.
- The Instagram profile `elbouchra_restaurant`, with the Arabic restaurant name, Ouargla location, and a profile phone snippet.
- A printed poultry menu page headed **LE CŒUR DE MENU — VOLAILLE / دجاج**, showing the six poultry dishes and prices listed in this specification.

The Entrées and Saveurs Confort item names/prices in this document are included from the written menu details supplied with the request; they are not legible on the three supplied screenshots. Treat the written details as the provided source of truth, but ask for clear photos of those menu pages before final owner sign-off.

Do not assume the screenshots contain the entire restaurant menu. If the restaurant has more menu pages, request them and add their contents as new data objects without redesigning the site.

---

## 11. Claude Code execution instructions

Build the complete working static website from this specification.

**Work in this order:**
1. Inspect the current project directory and preserve any existing useful assets.
2. Create the architecture described above, keeping all menu content in one dedicated data file.
3. Implement the responsive UI and all required interactions in vanilla HTML/CSS/JS.
4. Add the supplied logo to `assets/` if the image asset is available; do not fabricate a logo.
5. Populate all supplied menu items and exact prices.
6. Ensure uncertain items are excluded from the customer-facing menu and remain documented as TODOs.
7. Add a README with instructions to edit the menu data, preview locally, deploy, and generate the final QR code.
8. Create `assets/menu-source/` now and document the future-photo workflow in `README.md`.
9. Test at 320px, 375px, 390px, and 430px viewport widths, plus a desktop width.
10. Check Arabic RTL alignment, sticky navigation, safe-area padding, link targets, and price formatting.
11. Report what was built, which files were created, what still needs owner confirmation, and how to preview it.

**Do not stop after producing a mockup.** Deliver a functioning static site with real menu data and working category/search/call/WhatsApp interactions. Do not add a backend or paid service.


---

## 12. Adding the remaining menu photos later — owner workflow

**The owner may not have all menu photos available when the first version is built. The site must therefore be designed and documented so additional menu pages can be supplied directly to Claude Code later. Do not require the owner to send those photos to another service or to rebuild the website.**

### 12.1 Future photo folder

Create and keep this folder in the project:

```text
assets/
  menu-source/
    README.md
    page-01/
    page-02/
    page-03/
  dishes/
  logo.png
```

When the owner later supplies more menu-page photos to Claude Code, Claude Code should:
1. Accept the uploaded/attached images in the active Claude Code conversation.
2. Copy or save them into `assets/menu-source/` if the environment makes the attachments available as project files. Use clear sequential filenames such as `menu-page-04.jpg`, `menu-page-05.jpg`. Never pretend an image was saved if it is not actually available in the project.
3. Inspect every image visually, including small print, crossed-out lines, handwritten changes, and prices.
4. Extract the menu exactly as printed, preserving section hierarchy, item names, descriptions, and prices.
5. Add newly verified categories/items to `data/menu.js` (or the chosen single menu data file).
6. Keep the website renderer and styling unchanged unless a genuine new content requirement makes a small reusable enhancement necessary.
7. Report any unreadable, obscured, or ambiguous text as a question for the owner. Never guess a dish name or price.
8. Run a duplicate check before adding items. If a dish already exists, update it only when the new source clearly represents a correction or a newer menu; otherwise flag it for owner review.
9. Preserve the original supplied image files as source references. Do not replace them with edited/cropped versions. Cropped/enhanced working copies may be created separately for reading, but must not overwrite the originals.
10. Summarize what was added, what was updated, what remains uncertain, and the exact data-file changes.

If Claude Code cannot access an image attachment directly, it must ask the owner to place the image file in `assets/menu-source/` and provide its filename. It must not claim to have inspected an inaccessible image.

### 12.2 Extraction and verification rules

For every new page, build a temporary extraction table before editing the menu data:

| Field | Required handling |
|---|---|
| Page/source filename | Record the exact image filename |
| Main section | Preserve the printed section title |
| Subsection | Preserve the printed subsection title, if any |
| Original item name | Transcribe as printed |
| Clean display name | Optional spelling/diacritic cleanup; retain original in `sourceName` |
| Arabic name/description | Transcribe only if actually visible |
| Price | Exact integer amount in DA |
| Confidence | `clear`, `uncertain`, or `unreadable` |
| Owner question | Required for uncertain or unreadable entries |

**No invented data:** Do not infer ingredients, portion sizes, allergens, dietary suitability, descriptions, prices, or translations. Do not translate dish names automatically unless explicitly asked; preserve source text and mark translations as optional future content.

**Price safety:** If a price is partly hidden or unclear, set it to `null`, mark the item `status: "needs-confirmation"`, and keep it hidden from the customer-facing menu until confirmed.

**Spelling policy:** Preserve the source spelling in `sourceName`. A cleaned display spelling may be used when it is an obvious typographical correction, but include it in the change report for owner approval. Do not silently change the meaning of a dish.

**Duplicate policy:** Use stable unique IDs (lowercase kebab-case). Do not create duplicate IDs or duplicate dishes merely because the same item appears on more than one page.

### 12.3 Data model for future additions

Keep the current data model extensible. New pages should be added as new categories, groups, or items in the same menu data source. A suitable item may include:

```js
{
  id: "unique-dish-id",
  name: {
    fr: "Dish name as displayed",
    ar: "الاسم العربي إذا كان ظاهراً في المصدر",
    en: "English name only if supplied or approved"
  },
  sourceName: "Exact original spelling from the menu photo",
  description: {
    fr: "",
    ar: ""
  },
  price: 0,
  currency: "DA",
  image: null,
  available: true,
  source: "assets/menu-source/menu-page-04.jpg",
  status: "verified"
}
```

Use `price: null` and `status: "needs-confirmation"` for an unclear price. Do not use `0` as a placeholder for an unknown price. Do not display unverified items publicly.

The menu renderer must:
- Render any number of categories, subcategories, and dishes from data.
- Generate category navigation automatically from the category data.
- Handle missing Arabic/English translations gracefully.
- Handle missing dish photos gracefully.
- Skip records with `displayToCustomers: false` or `status: "needs-confirmation"`.
- Never assume a fixed number of categories or items.
- Keep prices and currency data separate from styling.

### 12.4 Copy-and-paste prompt for the owner to use with Claude Code later

When the owner has more menu photos, they can attach them to the Claude Code conversation and send this instruction:

> I am adding more pages from Restaurant El Bouchra's real menu. Inspect every attached menu photo carefully and extract all visible categories, subcategories, dish names, Arabic/French/English text, descriptions, and DA prices. Add the original images to `assets/menu-source/` if the attachments are accessible. Update the existing menu data file only; do not redesign or rewrite the website. Preserve all current verified items and prices. Do not duplicate existing dishes. Keep the source spelling in `sourceName` if you clean a typo. If any name or price is unclear, do not guess: add it to a review report and keep it hidden from the public menu until I confirm it. After extraction, show me a table of all new items and prices, list any uncertain entries, explain any changes to existing items, and test that the website still works on mobile. The website must continue to support future menu additions by editing data only.

### 12.5 Keep this process easy for non-technical updates

Add a short section to the project's `README.md` explaining:
- Where to put new menu photos: `assets/menu-source/`.
- How to ask Claude Code to extract them using the prompt above.
- Which data file Claude Code updates.
- That the design files (`index.html`, `styles.css`, `app.js`) normally should not need changes when adding dishes.
- That the owner must review uncertain items and prices before publishing.
- How to redeploy the static site after approving the updated menu.


---

## 13. One-message Claude Code handoff prompt — build now, add menu photos later, present on phone

**Purpose:** Build the professional menu presentation now using the supplied brand references and known menu data. The owner will attach the remaining menu-page photos directly to Claude Code later. The website design must remain stable while Claude Code adds the newly extracted menu data. The QR code is intended to open the hosted professional menu website, not to encode the entire menu as raw text.

### 13.1 Master prompt to paste into Claude Code

Copy and send the complete prompt below after opening the project folder in Claude Code and attaching this specification plus the currently available restaurant reference images:

```text
You are building the complete QR-code menu website for Restaurant El Bouchra in Ouargla, Algeria. Read the entire `el-bouchra-menu-spec.md` before doing anything. Treat it as the project specification and source of truth for the supplied brand details, menu items, prices, architecture, and design requirements.

MY MAIN REQUIREMENTS

1. Build a real, polished, mobile-first static website — not just a mockup, screenshot, design concept, or code sample.
2. The website is primarily for customers scanning a QR code on their phones. It must look excellent and work smoothly on real Android and iPhone screens.
3. Preserve the El Bouchra identity from the supplied references: circular black/white logo, gold/yellow details, warm restaurant red accents, Arabic restaurant name, tagline, and Ouargla location. Use the actual supplied logo asset if available; do not invent a replacement.
4. Populate all menu items and prices already listed in the specification accurately. Do not invent any missing dish, price, description, translation, opening hour, or social URL.
5. Keep all menu content separate from the website design. Use one clearly documented menu data file. Adding, removing, editing, reordering, or categorizing dishes must normally require changing only that data file. The HTML/CSS/JS renderer must support any number of categories, subcategories, and dishes without redesign.
6. Implement mobile-friendly category pills, search, readable Arabic RTL and French/English LTR text, prominent DA prices, dish-photo placeholders, and working phone and WhatsApp links. Display the social handle, but do not invent social profile URLs.
7. The hidden/obscured starter must not appear as a real dish. Keep it in the owner TODO/review notes until its name and price are confirmed.
8. Create and document `assets/menu-source/` so I can attach the remaining menu photos to Claude Code later. When I provide more photos in a future message, inspect them, extract the new menu information, check for duplicates, and update only the menu data file. Do not redesign the site. Never guess unclear names or prices; report them for my confirmation and keep uncertain items unpublished.
9. Add a README explaining how to edit the menu data, how I can give Claude Code more menu photos later, how to run the site locally, and how to publish it.
10. Do not add a backend, paid service, database, login, or heavy framework. Use static HTML/CSS/JS unless the project already has a useful setup that should be preserved.

IMPORTANT: THE RESULT MUST BE PRESENTABLE ON MY PHONE

I need to open the finished website on my own smartphone and show it as a professional restaurant menu. Do not stop when the files are created on the computer.

A. First, inspect the project and identify the available preview/deployment options.
B. Build and test the site locally. Check phone-sized widths (320, 360, 375, 390, 430 CSS px) and desktop. Fix overflow, broken RTL, tiny controls, sticky-tab overlap, and bottom action-bar overlap.
C. Make sure the site can be opened from a different device on the same Wi-Fi for testing, if the environment permits. If you use a local development server, tell me the exact LAN URL and any firewall/network steps. Do not describe localhost as a phone-accessible URL: `localhost` on my phone refers to the phone itself.
D. For an actual presentation outside my local Wi-Fi, deploy the static website to a public HTTPS hosting provider. Prefer a free option such as GitHub Pages, Netlify, or Vercel. Use an existing authenticated deployment integration if one is already configured. If login, account creation, repository creation, domain setup, or permission is required, stop at that step and give me exact simple instructions; do not ask me to reveal passwords or tokens in chat and do not perform account-sensitive actions without my approval.
E. Do not invent or fabricate a live URL. A public URL is valid only after deployment succeeds and you can verify it opens. If deployment cannot be completed from this environment, provide the exact deployment steps and clearly state that the site is not yet publicly accessible.
F. Once a real public HTTPS URL is verified, generate a QR code that encodes that URL. The QR must open the professional menu website on a phone; it must NOT encode the whole menu as a plain text payload. Put the QR image in the project, for example `assets/el-bouchra-menu-qr.png`, and include a printable high-resolution version if practical.
G. Test the QR code by decoding it and confirming that it contains exactly the verified public website URL. Explain that changing menu data later does not require changing the QR, as long as the deployed website URL stays the same.
H. If no public URL exists yet, do not generate a misleading final QR. You may create a clearly labelled temporary preview QR only if it encodes a stable, reachable URL; otherwise wait until deployment.

FUTURE MENU-PHOTO WORKFLOW

When I later attach more menu photos in Claude Code, use the existing project and follow this exact process:
1. Inspect every attached image carefully.
2. If the attachment is accessible as a file, save an unchanged copy in `assets/menu-source/` with a sequential, descriptive filename. If it is not accessible, ask me to place it in that folder and tell me the exact filename needed. Never claim to have saved or inspected an inaccessible image.
3. Extract section names, subsection names, dish names, visible Arabic/French/English text, descriptions, and prices exactly as printed.
4. Show me a review table of extracted dishes and prices before publishing changes if anything is uncertain or if the new page could alter existing items.
5. Check the current menu data to avoid duplicates. Keep stable unique IDs.
6. Update the menu data file only. Preserve the brand, layout, styling, interactions, and existing verified items.
7. Mark unclear items/prices as `needs-confirmation` and keep them hidden from customers. Never guess.
8. Run the site tests again and report exactly what changed.

DELIVERABLES

- A complete working static website.
- A maintainable menu data file separate from the design.
- The supplied logo and source assets organized in the project.
- `assets/menu-source/` ready for future menu images.
- README with owner-friendly update, preview, and deployment instructions.
- A verified public HTTPS presentation URL if deployment is possible and authorized.
- A QR code image that opens that verified URL. If deployment is not possible yet, explain the remaining step and do not pretend the QR is final.
- A short final report with files created, tests performed, phone-access method, public URL status, QR status, and owner confirmations still required.

Start by inspecting the project and the attached specification/images. Then implement the working website end-to-end. Ask me only when a decision or permission is genuinely required; do not stop for details that are already specified.
```

### 13.2 What the QR code should contain

The final QR code should contain **only the public HTTPS URL of the deployed menu website**, for example:

```text
https://your-restaurant-menu.example
```

The example above is illustrative only, not a real deployment URL. Claude Code must replace it with the actual verified URL after successful hosting.

This is the correct approach for a professional restaurant presentation:
- A customer scans the QR code.
- Their phone opens the designed El Bouchra menu website in the browser.
- They browse categories, dishes, Arabic translations, and DA prices.
- The restaurant can add dishes or update prices later without printing a new QR code, provided the website URL remains unchanged.

### 13.3 Phone presentation acceptance checklist

Do not consider the first delivery complete until these checks pass:

- [ ] The website opens on the owner's phone using a normal browser link.
- [ ] It does not require a developer tool, coding app, or local computer connection once publicly deployed.
- [ ] The first screen clearly identifies Restaurant El Bouchra.
- [ ] The logo is sharp and not stretched.
- [ ] Category tabs and search work with touch.
- [ ] Arabic text reads right-to-left and French text reads left-to-right.
- [ ] Every known dish has the correct DA price.
- [ ] Call and WhatsApp actions open the appropriate phone apps.
- [ ] No horizontal scrolling or clipped content appears on a normal phone.
- [ ] The QR code scans and opens the exact verified public menu URL.
- [ ] The site remains usable if optional food photos or social links are not yet supplied.

**Important distinction:** A local preview is useful for development, but it is not the final presentation link. For a presentation from anywhere using the phone's mobile data, the site needs a successful public HTTPS deployment first.
