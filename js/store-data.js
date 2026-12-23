// Donate store catalogue — only loaded by store.html (keeps the other pages light).
// ---------------------------------------------------------------------------
// IN-SERVER DONATE STORE (/donate). Everything is priced in store credits.
// Credits are bought with real money through Tebex (creditPacks below).
// rarity: common | rare | epic | legendary
// image: file in assets/store/ (leave out for an icon placeholder)
// ---------------------------------------------------------------------------
window.SITE.store = {
  buyUrl: "https://obsidianrp.tebex.store/category/3497188",   // your Tebex store link (used by any pack with no url of its own) — leave empty to show the packs as "Buy in-game / Discord"
  currency: "$",

  creditPacks: [
    { price: "5",  url: "", credits: 300,  bonus: 60 },
    { price: "10", url: "", credits: 500,  bonus: 100 },
    { price: "25", url: "", credits: 1000, bonus: 250 },
    { price: "50", url: "", credits: 2000, bonus: 500 },
    { price: "100", url: "", credits: 4000, bonus: 1000 },
  ],

  categories: [
    { id: "vehicle",     name: "Vehicles",    blurb: "Supercars and imports, delivered to your garage." },
    { id: "aircraft",    name: "Aircraft",    blurb: "Take to the skies." },
    { id: "weapon",      name: "Weapons",     blurb: "Custom weapons, added to your inventory." },
    { id: "other",       name: "Customise", blurb: "Make your character your own." },
    { id: "item",        name: "Items",       blurb: "Delivered to your inventory." },
  ],

  products: [
    // Vehicles (priced in real money, not credits)
    { cat: "vehicle", name: "1 of 1 Import", rarity: "legendary", price: "$50", featured: true,
      text: "A one-of-a-kind import vehicle, delivered to your garage. Only one exists." },

    // Supercars
    { cat: "vehicle", name: "1000RR", image: "items/1000rr.webp", cost: 2500 },
    { cat: "vehicle", name: "911 GTRSR", image: "items/911_gtrsr.webp", cost: 2500 },
    { cat: "vehicle", name: "Aston Martin Vantage", image: "items/aston_martin_vantage.webp", cost: 2500 },
    { cat: "vehicle", name: "Aventador", image: "items/aventador.webp", cost: 2500 },
    { cat: "vehicle", name: "Aventador LW", image: "items/aventador_lw.webp", cost: 2500 },
    { cat: "vehicle", name: "Bugatti Bolide", image: "items/bugatti_bolide.webp", cost: 2500 },
    { cat: "vehicle", name: "Enus Jubilee", image: "items/enus_jubilee.webp", cost: 2500 },
    { cat: "vehicle", name: "F250 Custom", image: "items/f250_custom.webp", cost: 2500 },
    { cat: "vehicle", name: "GT3RS", image: "items/gt3rs.webp", cost: 2500 },
    { cat: "vehicle", name: "GT3RSTT", image: "items/gt3rstt.webp", cost: 2500 },
    { cat: "vehicle", name: "Huracan TT", image: "items/huracan_tt.webp", cost: 2500 },
    { cat: "vehicle", name: "Lambo SVJ", image: "items/lambo_svj.webp", cost: 2500 },
    { cat: "vehicle", name: "Lambo Urus", image: "items/lambo_urus.webp", cost: 2500 },
    { cat: "vehicle", name: "Lincoln Continental", image: "items/lincoln_continental.webp", cost: 2500 },
    { cat: "vehicle", name: "Mustang GTD", image: "items/mustang_gtd.webp", cost: 2500 },
    { cat: "vehicle", name: "Pagani Huayra", image: "items/pagani_huayra.webp", cost: 2500 },
    { cat: "vehicle", name: "Panigale V4", image: "items/panigale_v4.webp", cost: 2500 },
    { cat: "vehicle", name: "Raptor 23", image: "items/raptor_23.webp", cost: 2500 },
    { cat: "vehicle", name: "Revuelto Leo", image: "items/revuelto_leo.webp", cost: 2500 },
    { cat: "vehicle", name: "Spectre", image: "items/spectre.webp", cost: 2500 },
    { cat: "vehicle", name: "SVT Cobra", image: "items/svt_cobra.webp", cost: 2500 },

    // Aircraft
    { cat: "aircraft", name: "Buckingham Nimbus", image: "items/buckingham_nimbus.webp", cost: 5200 },
    { cat: "aircraft", name: "Buckingham Volatus", image: "items/buckingham_volatus.webp", cost: 4800 },
    { cat: "aircraft", name: "Buckingham SuperVolito Carbon", image: "items/buckingham_supervolito_carbon.webp", cost: 4600 },
    { cat: "aircraft", name: "Buckingham Shamal", image: "items/buckingham_shamal.webp", cost: 3800 },
    { cat: "aircraft", name: "Buckingham Vestra", image: "items/buckingham_vestra.webp", cost: 3400 },
    { cat: "aircraft", name: "Maverick", image: "items/maverick.webp", cost: 2400 },

    // Items
    { cat: "item", name: "Gold Bar", image: "items/gold_bar.webp", cost: 3200 },

    // Weapons — custom skins sold in the in-game store (Immortal = top tier)
    { cat: "weapon", name: "Galaxy", image: "items/galaxy.webp", tier: "Immortal", rarity: "legendary", cost: 2000 },
    { cat: "weapon", name: "ARP Phoenix", image: "items/arp_phoenix.webp", tier: "Immortal", rarity: "legendary", cost: 2800 },
    { cat: "weapon", name: "M249 Black x White", image: "items/m249_black_x_white.webp", tier: "Immortal", rarity: "legendary", cost: 2400 },
    { cat: "weapon", name: "Redline Fang", image: "items/redline_fang.webp", tier: "Immortal", rarity: "legendary", cost: 1900 },
    { cat: "weapon", name: "Devil AKM", image: "items/devil_akm.webp", tier: "Mythical", rarity: "epic", cost: 2100 },
    { cat: "weapon", name: "WF Glock", image: "items/wf_glock.webp", tier: "Mythical", rarity: "epic", cost: 1800 },
    { cat: "weapon", name: "Bubblegum SIG", image: "items/bubblegum_sig.webp", tier: "Mythical", rarity: "epic", cost: 1600 },
    { cat: "weapon", name: "Drip AS Val", image: "items/drip_as_val.webp", tier: "Mythical", rarity: "epic", cost: 1400 },
    { cat: "weapon", name: "WF FAL", image: "items/wf_fal.webp", tier: "Mythical", rarity: "epic", cost: 1300 },
    { cat: "weapon", name: "Deadly AK", image: "items/deadly_ak.webp", cost: 2000 },
    { cat: "weapon", name: "Deagle Cerberus", image: "items/deagle_cerberus.webp", cost: 2000 },
    { cat: "weapon", name: "Hypnosis AR", image: "items/hypnosis_ar.webp", cost: 2000 },
    { cat: "weapon", name: "Joker AR", image: "items/joker_ar.webp", cost: 2000 },
    { cat: "weapon", name: "M4 Cerberus", image: "items/m4_cerberus.webp", cost: 2000 },
    { cat: "weapon", name: "SX22 Uniglow Pump Shotgun", image: "items/sx22_uniglow_pump_shotgun.webp", cost: 2000 },
    { cat: "weapon", name: "AK47 Boar", image: "items/ak47_boar.webp", cost: 1800 },
    { cat: "weapon", name: "Draco Stormborn", image: "items/draco_stormborn.webp", cost: 1800 },
    { cat: "weapon", name: "Gold 1911", image: "items/gold_1911.webp", cost: 1800 },
    { cat: "weapon", name: "Japar AR", image: "items/japar_ar.webp", cost: 1800 },
    { cat: "weapon", name: "Salty Snack", image: "items/salty_snack.webp", cost: 1800 },
    { cat: "weapon", name: "Draco Green Drip", image: "items/draco_green_drip.webp", cost: 1600 },
    { cat: "weapon", name: "Ember Katana", image: "items/ember_katana.webp", cost: 1600 },
    { cat: "weapon", name: "Xmas USP Pistol", image: "items/xmas_usp_pistol.webp", cost: 1500 },
    { cat: "weapon", name: "Bowie Primknife", image: "items/bowie_primknife.webp", cost: 1200 },
    { cat: "weapon", name: "MP5 Nezo", image: "items/mp5_nezo.webp", cost: 1200 },


    // Character slots (real money, bought through Tebex). Packages don't stack: the highest one counts.
    // Everyone starts with 1 slot, so the 3-slot package is 4 characters in total (the maximum).
    { cat: "other", name: "1 Character Slot", square: true, buy: true, image: "items/character_slot_2.webp", rarity: "rare", price: "$19.99",
      text: "Play up to 2 characters: the 1 everyone starts with, plus 1 more. Your Discord must be linked to FiveM.",
      warn: "Slot packages don't add together. Only your highest one counts. Maximum 4 characters in total." },
    { cat: "other", name: "2 Character Slots", square: true, buy: true, image: "items/character_slot_3.webp", rarity: "epic", price: "$39.99",
      text: "Play up to 3 characters: the 1 everyone starts with, plus 2 more. Your Discord must be linked to FiveM.",
      warn: "Slot packages don't add together. Only your highest one counts. Maximum 4 characters in total." },
    { cat: "other", name: "3 Character Slots", square: true, buy: true, image: "items/character_slot_4.webp", rarity: "legendary", price: "$59.99",
      text: "Play up to 4 characters: the 1 everyone starts with, plus 3 more. Your Discord must be linked to FiveM.",
      warn: "Slot packages don't add together. Only your highest one counts. Maximum 4 characters in total." },
  ],

  // Monthly subscriptions (Tebex recurring). comingSoon shows a badge instead of a button.
  vip: {
    benefits: [
      "Limited vehicles per month", "Priority support 24/7", "Early access to new content", "Cash per month",
      "VIP emotes", "Private workshop access", "Priority queue", "Character slots", "Garage slots",
      "Job payout", "Exclusive Discord role", "Access to VIP clothing",
    ],
    tiers: [
      { name: "OBSIDIAN SILVER", price: "$12.99 /mo", color: "#9aa5b8", comingSoon: true, url: "",
        cells: ["x", "x", "x", "x", "x", "x", "check", "2", "3", "+15%", "check", "check"] },
      { name: "OBSIDIAN GOLD", price: "$24.99 /mo", color: "#f0a030", comingSoon: true, url: "",
        cells: ["x", "x", "x", "$10,000", "check", "check", "check", "4", "6", "+35%", "check", "check"] },
      { name: "OBSIDIAN DIAMOND", price: "$44.99 /mo", color: "#5b8def", comingSoon: true, url: "",
        cells: ["2", "check", "check", "$30,000", "check", "check", "check", "8", "Unlimited", "+60%", "check", "check"] },
    ],
  },
};
