// ---------------------------------------------------------------------------
// OBSIDIAN RP recruitment site settings — edit this file to change departments,
// requirements, links and FAQ. Every department gets its own page at
// department.html?d=<id>.
// ---------------------------------------------------------------------------

window.SITE = {
  name: "OBSIDIAN RP",

  // Discord invite link
  discordUrl: "https://discord.gg/YOUR-INVITE",

  // Discord server ID. If the server widget is turned on (Server Settings →
  // Widget → Enable Server Widget) the site shows how many members are online.
  discordGuildId: "1268796397126422528",

  // Server connect link (cfx.re/join/xxxxxx) — leave empty to hide the button.
  // When set, the site also shows the live player count.
  connectUrl: "",

  // Used for any department that doesn't have its own applyUrl
  // (e.g. a Discord applications channel or a general Google Form).
  defaultApplyUrl: "https://discord.gg/YOUR-INVITE",

  socials: {
    facebook: "",
    instagram: "",
    twitter: "",
  },

  // "Why play here" cards on the home page
  // icon: bolt | trophy | chat | staff | users | police | ems | mechanic
  highlights: [
    { icon: "bolt", title: "Serious roleplay", text: "Story-driven RP where your character's choices actually shape the city." },
    { icon: "trophy", title: "Real careers", text: "Join a department, train up and climb the ranks with proper promotions." },
    { icon: "staff", title: "Fair, active staff", text: "A staff team that answers tickets and keeps the city fair for everyone." },
    { icon: "users", title: "Tight community", text: "A Discord full of people who love roleplay as much as you do." },
  ],

  // Requirements that apply to every department
  generalRequirements: [
    "18 years or older",
    "A working, clear microphone",
    "Member of the OBSIDIAN RP Discord",
    "Read and agree to the server rules",
    "No active bans or recent warnings",
  ],

  // Default application process — a department can override it with its own `process`
  process: [
    { title: "Apply", text: "Fill out the department's application. Be detailed and honest." },
    { title: "Review", text: "Department leadership reviews applications, usually within a few days." },
    { title: "Interview", text: "If accepted, you'll be invited to an interview in Discord." },
    { title: "Training", text: "Complete training with a field trainer, then hit the streets." },
  ],

  // status: "open" | "limited" | "closed"
  // accent: the department's colour, used on its page
  // icon: police | sheriff | ems | dispatch | doj | mechanic | staff
  // applyUrl: this department's application form; empty = defaultApplyUrl
  departments: [
    {
      id: "lspd",
      name: "Los Santos Police Department",
      short: "LSPD",
      icon: "police",
      accent: "#3b82f6",
      status: "open",
      applyUrl: "",
      tagline: "Protect and serve the streets of Los Santos.",
      about:
        "The LSPD patrols the city of Los Santos, responding to everything from traffic stops to armed robberies. Officers are expected to lead with realistic, fair roleplay and create great scenes for everyone involved.",
      duties: [
        "City patrol and emergency response",
        "Traffic enforcement and pursuits",
        "Investigations, arrests and report writing",
        "Specialised divisions once you're settled in",
      ],
      requirements: [
        "Basic knowledge of police procedure (we'll teach the rest)",
        "Able to stay calm and professional in heated RP",
        "Active in city at least a few times a week",
      ],
      ranks: ["Cadet", "Officer", "Senior Officer", "Corporal", "Sergeant", "Lieutenant", "Captain", "Commander", "Assistant Chief", "Chief of Police"],
    },
    {
      id: "bcso",
      name: "Blaine County Sheriff's Office",
      short: "BCSO",
      icon: "sheriff",
      accent: "#d4a017",
      status: "open",
      applyUrl: "",
      tagline: "Keep the peace across Blaine County.",
      about:
        "The BCSO covers Sandy Shores, Paleto Bay and everything in between. Deputies handle rural patrol, wildlife and backcountry calls, and back up the LSPD when the city gets busy.",
      duties: [
        "County patrol from Sandy Shores to Paleto Bay",
        "Rural, highway and off-road response",
        "Supporting other agencies on major incidents",
      ],
      requirements: [
        "Comfortable patrolling solo in the county",
        "Good communication over radio",
        "Active in city at least a few times a week",
      ],
      ranks: ["Deputy Trainee", "Deputy", "Senior Deputy", "Corporal", "Sergeant", "Lieutenant", "Captain", "Undersheriff", "Sheriff"],
    },
    {
      id: "ems",
      name: "Fire & EMS",
      short: "EMS",
      icon: "ems",
      accent: "#ef4444",
      status: "open",
      applyUrl: "",
      tagline: "Save lives when it matters most.",
      about:
        "Fire & EMS responds to injuries, fires and rescues across the whole state. Medics bring the city back to life after shootouts, crashes and everything else OBSIDIAN RP throws at them.",
      duties: [
        "Emergency medical response and patient care",
        "Hospital treatment and check-ups",
        "Fire response and rescue operations",
      ],
      requirements: [
        "Interest in medical roleplay (no real-world experience needed)",
        "Neutral: medics don't take sides",
        "Active in city at least a few times a week",
      ],
      ranks: ["EMT Trainee", "EMT", "Paramedic", "Senior Paramedic", "Lieutenant", "Captain", "Deputy Chief", "Fire Chief"],
    },
    {
      id: "dispatch",
      name: "Communications & Dispatch",
      short: "Dispatch",
      icon: "dispatch",
      accent: "#22c55e",
      status: "limited",
      applyUrl: "",
      tagline: "The voice behind every call.",
      about:
        "Dispatchers keep emergency services organised: taking 911 calls, assigning units and keeping everyone updated during chaotic scenes. A great dispatcher makes the whole city run smoother.",
      duties: [
        "Taking and relaying 911 calls",
        "Assigning and tracking units",
        "Coordinating radio traffic during major incidents",
      ],
      requirements: [
        "Clear voice and a quality microphone",
        "Able to multitask under pressure",
      ],
      ranks: ["Trainee Dispatcher", "Dispatcher", "Senior Dispatcher", "Dispatch Supervisor", "Communications Director"],
    },
    {
      id: "doj",
      name: "Department of Justice",
      short: "DOJ",
      icon: "doj",
      accent: "#a78bfa",
      status: "limited",
      applyUrl: "",
      tagline: "Uphold the law in the courtroom.",
      about:
        "The DOJ runs the legal side of OBSIDIAN RP: court cases, warrants, lawyers and judges. It's for players who love detailed, serious roleplay and know how to argue a case.",
      duties: [
        "Representing clients as a defence attorney or prosecutor",
        "Hearing cases and signing warrants as a judge",
        "Keeping the city's laws and records up to date",
      ],
      requirements: [
        "Strong writing and speaking skills",
        "Solid understanding of the server's penal code",
      ],
      ranks: ["Paralegal", "Public Defender", "Attorney", "District Attorney", "Judge", "Federal Judge", "Chief Justice"],
    },
    {
      id: "mechanics",
      name: "Mechanics",
      short: "Mechanics",
      icon: "mechanic",
      accent: "#f97316",
      status: "open",
      applyUrl: "",
      tagline: "Keep the city's wheels turning.",
      about:
        "Mechanics repair, tune and tow the city's vehicles. It's a civilian job with plenty of RP: running the shop, building customer relationships and handling roadside calls.",
      duties: [
        "Repairs, upgrades and custom tuning",
        "Towing and roadside assistance",
        "Running and growing the shop",
      ],
      requirements: [
        "Friendly, customer-facing attitude",
        "Active in city at least a few times a week",
      ],
      ranks: ["Apprentice", "Mechanic", "Senior Mechanic", "Shop Manager", "Owner"],
    },
    {
      id: "staff",
      name: "Staff Team",
      short: "Staff",
      icon: "staff",
      accent: "#ff2e9a",
      status: "closed",
      applyUrl: "",
      tagline: "Help run OBSIDIAN RP behind the scenes.",
      about:
        "The staff team keeps OBSIDIAN RP fair and fun: handling reports, answering tickets and making sure everyone follows the rules. Staff are trusted members of the community who lead by example.",
      duties: [
        "Responding to in-game reports and Discord tickets",
        "Enforcing server rules fairly and consistently",
        "Helping new players get settled in",
      ],
      requirements: [
        "Active member of the community for at least 1 month",
        "Excellent knowledge of the server rules",
        "Mature, patient and unbiased",
      ],
      ranks: ["Trial Moderator", "Moderator", "Senior Moderator", "Admin", "Senior Admin", "Head Admin"],
    },
  ],

  // ---------------------------------------------------------------------------
  // IN-SERVER DONATE STORE (/donate). Everything is priced in store credits.
  // Credits are bought with real money through Tebex (creditPacks below).
  // rarity: common | rare | epic | legendary
  // image: file in assets/store/ (leave out for an icon placeholder)
  // ---------------------------------------------------------------------------
  store: {
    buyUrl: "",   // your Tebex store link (used by any pack with no url of its own) — leave empty to show the packs as "Buy in-game / Discord"
    currency: "$",

    creditPacks: [
      { price: "5",  url: "", credits: 300,  bonus: 60 },
      { price: "10", url: "", credits: 500,  bonus: 100 },
      { price: "25", url: "", credits: 1000, bonus: 250 },
      { price: "50", url: "", credits: 2000, bonus: 500 },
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

      // Customisation
      { cat: "other", name: "Custom Plate", image: "items/custom_plate.webp", rarity: "epic", cost: 300, text: "Pick your own number plate (2–8 characters)." },
      { cat: "other", name: "Private Phone Number", image: "items/private_phone_number.webp", rarity: "rare", cost: 250, text: "Choose your own phone number (6–10 digits)." },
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
  },

  faq: [
    {
      q: "Can I be in more than one department?",
      a: "You can only be in one emergency service (police, sheriff, EMS or dispatch) at a time. Civilian jobs like Mechanics can be held on a different character.",
    },
    {
      q: "How long do applications take?",
      a: "Most departments review applications within a few days. You'll be contacted in Discord, so keep your DMs open.",
    },
    {
      q: "I was denied. Can I re-apply?",
      a: "Yes, usually after 2 weeks. Use the time to get more RP experience in the city and take on any feedback you were given.",
    },
    {
      q: "Do I need real-world experience?",
      a: "No. Every department trains new members from the ground up. We care more about attitude and roleplay than real-life knowledge.",
    },
  ],
};
