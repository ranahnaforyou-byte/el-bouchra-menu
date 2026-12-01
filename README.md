# Restaurant El Bouchra — QR menu (demo)

Static mobile menu. No server, no build step. **Live:** https://ranahnaforyou-byte.github.io/el-bouchra-menu/

## Files
- `index.html` — page shell (no dishes in it)
- `styles.css` — design
- `app.js` — builds the menu, tabs and search from the data
- `data/menu.js` — **all dishes and prices; the only file to edit for menu changes**
- `assets/logo.png` — logo cropped from the restaurant's Instagram profile picture
- `assets/menu-source/` — original photos of the printed menu pages

## Preview
Open `index.html` directly in a browser (works from `file://`), or run
`python3 -m http.server 8000` in this folder and open http://localhost:8000.
`localhost` only works on the same computer; a phone needs a deployed URL.

## Edit the menu
In `data/menu.js`:
- Add a dish: add `{ id: "new-id", name: { fr: "...", ar: "..." }, price: 700, currency: "DA", available: true }` to a group's `items`.
- Add a category: add an object to `menu`; its tab appears automatically.
- Hide a dish temporarily: `available: false`. Unconfirmed dish: `status: "needs-confirmation"` (never shown).
- A combo card: give the item `badge` and `includes: ["...", "..."]`.

## Adding more menu photos later (with Claude Code)
1. Put the photos in `assets/menu-source/` (or attach them in the conversation).
2. Ask: *"Extract these new menu pages into data/menu.js only. Do not redesign. Keep unclear names or prices hidden and list them for me."*
3. Review the list of uncertain items before publishing.
The design files normally do not change when dishes are added.

## Publish (later)
Live on GitHub Pages: https://ranahnaforyou-byte.github.io/el-bouchra-menu/ (every push to `main` republishes it in about a minute). QR code: `assets/el-bouchra-menu-qr.png`. After the final HTTPS URL is live and verified, generate the QR code for that URL. Menu changes later do not need a new QR as long as the URL stays the same.

## Still to confirm with the owner
- Crossed-out warm starter between Duo Bourek and Omelette Fromage (looks like "Brik Tunisien", ~400 DA): keep or remove? Currently hidden.
- Menu Enfants M1: the pizza choices are partly covered in the photo ("… / Viande / Thon"). Shown as "Pizza + Boisson".
- Spellings cleaned from the print: Froumage → Fromage, Omlette → Omelette, Chiken → Chicken, Cordon Blue → Cordon Bleu, Cesar → César.
- Arabic labels added for the new sections (عروض خاصة، كومبو، قائمة الأطفال) — please check.
- Arabic names exist only for the poultry dishes; add others if wanted.
- Exact Instagram / Facebook / TikTok URLs (handle shown as text: @elbouchra_restaurant).
- Prices current? Any other menu pages (pizza, burgers, tacos, drinks, desserts…)?
