/*
 * Restaurant El Bouchra — menu data (the ONLY file you normally edit).
 *
 * - Add a dish: add an object to the right `items` array.
 * - Add a category: add an object to `menu` (a tab is created automatically).
 * - Prices are whole numbers in Algerian dinars (DA). Use `price: null` if unknown.
 * - Hide a dish: `available: false`. Unconfirmed dishes: `status: "needs-confirmation"`
 *   (they are never shown to customers).
 * - `sourceName` keeps the spelling printed on the paper menu when the display name was cleaned.
 * - `includes` turns an item into a combo card (list of what is in the combo).
 */
window.EL_BOUCHRA = {
  restaurant: {
    name: { fr: "Restaurant El Bouchra", en: "Restaurant El Bouchra", ar: "مطعم البشرى" },
    tagline: { ar: "كلنا بشرى... كلكم بشرى" },
    since: 2025,
    location: { ar: "لاسيليس - ورقلة", fr: "Lasilis, Ouargla", en: "Lasilis, Ouargla, Algeria" },
    phoneDisplay: "07 70 42 44 39",
    phoneE164: "+213770424439",
    whatsappUrl: "https://wa.me/213770424439",
    social: {
      handle: "@elbouchra_restaurant",
      instagramUrl: null, // TODO: confirm exact profile URL with the owner
      facebookUrl: null,  // TODO
      tiktokUrl: null     // TODO
    }
  },

  menu: [
    {
      id: "selections-speciales",
      title: { fr: "Sélections Spéciales", en: "Special Selections", ar: "عروض خاصة" },
      source: "assets/menu-source/menu-page-01-selections-speciales.jpg",
      groups: [
        {
          id: "combo",
          title: { fr: "Combo", en: "Combo", ar: "كومبو" },
          items: [
            { id: "combo-1", badge: "1", name: { fr: "Combo 1" }, includes: ["Burger Classico", "Frites", "Cannette"], price: 600, currency: "DA", available: true },
            { id: "combo-2", badge: "2", name: { fr: "Combo 2" }, includes: ["2 Burger (1 Crunchy + 1 Classico)", "Frites", "Cannette"], price: 1000, currency: "DA", available: true },
            { id: "combo-3", badge: "3", name: { fr: "Combo 3" }, includes: ["Fajitas (Poulet)", "Nuggets", "Cannette"], price: 1000, currency: "DA", available: true }
          ]
        },
        {
          id: "menu-enfants",
          title: { fr: "Menu Enfants", en: "Kids Menu", ar: "قائمة الأطفال" },
          items: [
            { id: "menu-enfant-m1", badge: "M1", name: { fr: "Menu M1" }, includes: ["Pizza", "Boisson"], price: 650, currency: "DA", available: true,
              noteForOwner: "Photo partly covered: the pizza choice reads '(… / Viande / Thon)'. Confirm the full list of pizza options." },
            { id: "menu-enfant-m2", badge: "M2", name: { fr: "Menu M2" }, includes: ["Burger", "Frite", "Boisson"], price: 700, currency: "DA", available: true },
            { id: "menu-enfant-m3", badge: "M3", name: { fr: "Menu M3" }, includes: ["Snacks (Nuggets + Frite)", "Boisson"], price: 700, currency: "DA", available: true }
          ]
        }
      ]
    },
    {
      id: "entrees",
      title: { fr: "Entrées", en: "Starters", ar: "المقبلات" },
      source: "assets/menu-source/menu-page-02-entrees.jpg",
      groups: [
        {
          id: "entrees-froides",
          title: { fr: "Entrées Froides", en: "Cold Starters", ar: "مقبلات باردة" },
          items: [
            { id: "salade-saison", name: { fr: "Salade Saison" }, price: 350, currency: "DA", available: true },
            { id: "salade-tomate-thon", name: { fr: "Salade Tomate au Thon" }, price: 500, currency: "DA", available: true },
            { id: "salade-cesar", name: { fr: "Salade César" }, sourceName: "Salade Cesar", price: 600, currency: "DA", available: true },
            { id: "la-nicoise", name: { fr: "La Niçoise" }, price: 600, currency: "DA", available: true },
            { id: "salade-croustilles-camembert", name: { fr: "Salade de Croustilles de Camembert" }, price: 850, currency: "DA", available: true },
            { id: "salade-assiette-fromage", name: { fr: "Salade Assiette de Fromage" }, sourceName: "Salade Assiette de Froumage", price: 900, currency: "DA", available: true,
              noteForOwner: "Spelling normalized from Froumage to Fromage; confirm." },
            { id: "salade-el-bouchra", name: { fr: "Salade El Bouchra" }, price: 1000, currency: "DA", available: true }
          ]
        },
        {
          id: "entrees-chaudes",
          title: { fr: "Entrées Chaudes", en: "Warm Starters", ar: "مقبلات ساخنة" },
          items: [
            { id: "duo-bourek", name: { fr: "Duo Bourek" }, price: 300, currency: "DA", available: true },
            { id: "hidden-starter-todo", name: { fr: "[TODO] Crossed-out line (looks like 'Brik Tunisien', ~400 DA)" }, price: null, currency: "DA",
              status: "needs-confirmation", displayToCustomers: false,
              noteForOwner: "This line is struck through on the photo. Confirm name and price, or confirm it was removed from the menu." },
            { id: "omelette-fromage", name: { fr: "Omelette Fromage" }, sourceName: "Omlette Froumage", price: 400, currency: "DA", available: true,
              noteForOwner: "Spelling normalized; confirm." },
            { id: "omelette-chef", name: { fr: "Omelette de Chef" }, sourceName: "Omlette de Chef", price: 600, currency: "DA", available: true,
              noteForOwner: "Spelling normalized from Omlette; confirm." }
          ]
        }
      ]
    },
    {
      id: "saveurs-confort",
      title: { fr: "Saveurs Confort", en: "Comfort Classics", ar: "أطباق مريحة" },
      source: "assets/menu-source/menu-page-03-saveurs-confort.jpg",
      groups: [
        {
          id: "pasta",
          title: { fr: "Pasta", en: "Pasta", ar: "المعكرونة" },
          items: [
            { id: "alfredo", name: { fr: "Alfredo" }, price: 650, currency: "DA", available: true },
            { id: "bolognaise", name: { fr: "Bolognaise" }, price: 750, currency: "DA", available: true },
            { id: "pasta-4-fromages", name: { fr: "Pasta 4 Fromages" }, sourceName: "Pasta 4 Froumage", price: 800, currency: "DA", available: true,
              noteForOwner: "Spelling normalized from Froumage to Fromages; confirm." }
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
      source: "assets/menu-source/menu-page-04-coeur-de-menu.jpg",
      groups: [
        {
          id: "volaille",
          title: { fr: "Volaille", en: "Poultry", ar: "دجاج" },
          items: [
            { id: "supreme-poulet-grille", name: { fr: "Suprême de Poulet Grillé", ar: "شريحة دجاج مشوي" }, sourceName: "Supreme de Poulet Grillé", price: 900, currency: "DA", available: true },
            { id: "poulet-florentine", name: { fr: "Poulet à la Florentine", ar: "دجاج صلصة السبانخ والجبن" }, sourceName: "Poulet a la Florentine", price: 950, currency: "DA", available: true, flag: "it" },
            { id: "chicken-crispers-tartare", name: { fr: "Chicken Crispers aux Sauce Tartare" }, sourceName: "Chiken Crispers aux Sauce Tartare", price: 1200, currency: "DA", available: true,
              noteForOwner: "Printed 'Chiken Crispers aux Sauce Tartare'; confirm cleaned wording." },
            { id: "escalope-milanaise", name: { fr: "Escalope à la Milanaise", ar: "شريحة دجاج مقرمش على الطريقة الإيطالية" }, price: 1300, currency: "DA", available: true, flag: "it" },
            { id: "poulet-creme-champignon", name: { fr: "Poulet à la Crème Champignon", ar: "دجاج بكريمة الفطر" }, price: 1300, currency: "DA", available: true },
            { id: "cordon-bleu", name: { fr: "Cordon Bleu", ar: "دجاج محشو بالجبن الذائب و مغطى بطبقة مقرمشة" }, sourceName: "Cordon Blue", price: 1350, currency: "DA", available: true,
              noteForOwner: "Printed 'Cordon Blue'; confirm 'Cordon Bleu'." }
          ]
        }
      ]
    }
  ]
};
