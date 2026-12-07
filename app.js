(() => {
  "use strict";

  const STORAGE_KEY = "nexus_game_hub_profile_v1";

  const PRESET_PROFILES = {
    abhishek: {
      name: "ABHISHEK",
      uids: {
        valorant: "Abhi#IND",
        genshin: "804192650",
        wuwa: "901482311",
        nte: "770194520",
      },
    },
    nikitin: {
      name: "NIKITIN",
      uids: {
        valorant: "Nikitin#EUW",
        genshin: "700881234",
        wuwa: "600412980",
        nte: "770998120",
      },
    },
  };

  const GAMES = {
    valorant: {
      id: "valorant",
      name: "Valorant",
      short: "VAL",
      theme: "valorant",
      badge: "Tracker Live",
      platforms: ["AP", "EP9"],
      hours: 840,
      summary:
        "Tactical FPS profile tracking your competitive rank, agent mastery, headshot percentage, and recent match scoreboards.",
      ctaLabel: "+53 Matches",
      switcherSubtitle: "Ascendant II · 78 RR",
      accent: "#ff6961",
      quickStats: [
        { label: "Rank", value: "Ascendant II" },
        { label: "K/D", value: "1.28" },
        { label: "HS%", value: "26.4%" },
        { label: "Win%", value: "58.2%" },
      ],
      showcaseHeading: "Top Agents & Mastery",
      activityHeading: "Last Competitive Match",
      activity: {
        badge: "Competitive · Haven",
        title: "Victory 13 – 9 (MVP)",
        metricMain: "24 / 11 / 6 KDA",
        metricSub: "298 ACS · 31% HS · +22 RR",
        thumbText: "VAL",
      },
      characters: [
        {
          id: "gekko",
          name: "Gekko",
          role: "Initiator · Main",
          meta: "68% Win Rate · 256 ACS · Wingman & Dizzy utility",
          badge: "68%",
          colorA: "#9be15d",
          colorB: "#ff6961",
          stats: [
            { label: "ACS", value: "256.4" },
            { label: "K/D Ratio", value: "1.34" },
            { label: "Headshot %", value: "27.8%" },
            { label: "First Bloods", value: "184" },
            { label: "Clutches Won", value: "39" },
            { label: "Matches", value: "64" },
          ],
          gearTitle: "Weapon Precision & Loadout",
          gear: [
            { name: "Vandal · Prime", main: "31.2% HS", cv: "428 Kills", subs: ["Body 56%", "Leg 12%", "Avg Dmg 148"] },
            { name: "Phantom · Recon", main: "25.4% HS", cv: "212 Kills", subs: ["Spray Control 88%", "Close Range +14%"] },
            { name: "Sheriff · Singularity", main: "44.0% HS", cv: "96 Kills", subs: ["Eco Round Win 41%", "1-Tap Rate 38%"] },
          ],
        },
        {
          id: "jett",
          name: "Jett",
          role: "Duelist · Entry",
          meta: "59% Win Rate · 284 ACS · High-tempo Operator",
          badge: "284",
          colorA: "#7ec8ff",
          colorB: "#3d5afe",
          stats: [
            { label: "ACS", value: "284.1" },
            { label: "K/D Ratio", value: "1.41" },
            { label: "Headshot %", value: "29.1%" },
            { label: "First Bloods", value: "241" },
            { label: "Operator Kills", value: "178" },
            { label: "Matches", value: "48" },
          ],
          gearTitle: "Weapon Precision & Loadout",
          gear: [
            { name: "Operator · Reaver", main: "74.5% Hit", cv: "178 Kills", subs: ["First Pick 62%", "Defense Hold 71%"] },
            { name: "Vandal · Kuronami", main: "28.9% HS", cv: "310 Kills", subs: ["Entry Success 64%", "Trade Rate 49%"] },
          ],
        },
        {
          id: "clove",
          name: "Clove",
          role: "Controller · Flex",
          meta: "61% Win Rate · 232 ACS · Post-death Ruse smokes",
          badge: "61%",
          colorA: "#e07bff",
          colorB: "#ff6b9d",
          stats: [
            { label: "ACS", value: "232.0" },
            { label: "K/D Ratio", value: "1.21" },
            { label: "Headshot %", value: "24.5%" },
            { label: "Smoke Assists", value: "412" },
            { label: "Self Revives", value: "27" },
            { label: "Matches", value: "30" },
          ],
          gearTitle: "Weapon Precision & Loadout",
          gear: [
            { name: "Phantom · Mystbloom", main: "26.1% HS", cv: "194 Kills", subs: ["Smoke Spam 44 Kills", "Clutch 1v2: 9"] },
            { name: "Ghost · Sovereign", main: "39.0% HS", cv: "82 Kills", subs: ["Pistol Round Win 63%"] },
          ],
        },
      ],
      matches: [
        { map: "Haven", agent: "Gekko", kda: "24 / 11 / 6", result: "WIN 13–9 (+22 RR)", win: true },
        { map: "Ascent", agent: "Jett", kda: "27 / 15 / 3", result: "WIN 13–10 (+19 RR)", win: true },
        { map: "Lotus", agent: "Clove", kda: "16 / 17 / 9", result: "LOSS 10–13 (-15 RR)", win: false },
        { map: "Sunset", agent: "Gekko", kda: "21 / 12 / 8", result: "WIN 13–7 (+24 RR)", win: true },
      ],
    },

    genshin: {
      id: "genshin",
      name: "Genshin Impact",
      short: "GEN",
      theme: "genshin",
      badge: "Enka Showcase",
      platforms: ["AR60", "WL9"],
      hours: 690,
      summary:
        "Enka.Network character card showcase featuring Spiral Abyss 36★ clears, constellations, weapons, and artifact Crit Value.",
      ctaLabel: "+36★ Abyss",
      switcherSubtitle: "AR 60 · Abyss 36★",
      accent: "#6fb3ff",
      quickStats: [
        { label: "AR / WL", value: "60 / 9" },
        { label: "Abyss", value: "36 / 36★" },
        { label: "Theater", value: "Act 10" },
        { label: "Built", value: "18 Units" },
      ],
      showcaseHeading: "Enka Character Showcase",
      activityHeading: "Spiral Abyss & Imaginarium Log",
      activity: {
        badge: "Floor 12-3 · 36★ Clear",
        title: "Neuvillette Hypercarry",
        metricMain: "12 / 12 Chambers",
        metricSub: "Fastest Clear 48s · Top 1% Akasha",
        thumbText: "ENKA",
      },
      characters: [
        {
          id: "neuvillette",
          name: "Neuvillette",
          role: "Lv.90 · C1 · Hydro",
          meta: "Tome of Eternal Flow R1 · 4pc Marechaussee · 242.6 CV",
          badge: "C1",
          colorA: "#58b8ff",
          colorB: "#2548a8",
          stats: [
            { label: "Max HP", value: "41,860" },
            { label: "CRIT Rate", value: "63.8%" },
            { label: "CRIT DMG", value: "296.4%" },
            { label: "Energy Recharge", value: "122.4%" },
            { label: "Hydro DMG", value: "46.6%" },
            { label: "Talents", value: "10 / 9 / 10" },
          ],
          gearTitle: "Artifacts (Marechaussee Hunter · Total 242.6 CV)",
          gear: [
            { name: "Flower · Hunter's Brooch", main: "HP +4,780", cv: "46.6 CV", subs: ["CRIT DMG +28.0%", "CRIT Rate +9.3%", "HP% +9.9%", "ER +5.2%"] },
            { name: "Plume · Masterpiece's Overture", main: "ATK +311", cv: "43.5 CV", subs: ["CRIT DMG +21.8%", "CRIT Rate +10.9%", "HP% +5.8%", "HP +239"] },
            { name: "Sands · Moment of Judgment", main: "HP% 46.6%", cv: "41.2 CV", subs: ["CRIT Rate +12.4%", "CRIT DMG +16.4%", "ER +11.0%", "EM +21"] },
            { name: "Goblet · Forgotten Vessel", main: "Hydro DMG 46.6%", cv: "38.9 CV", subs: ["CRIT DMG +24.1%", "CRIT Rate +7.4%", "HP% +10.5%", "DEF +19"] },
            { name: "Circlet · Veteran's Visage", main: "CRIT DMG 62.2%", cv: "72.4 CV*", subs: ["CRIT Rate +14.0%", "HP% +14.6%", "ER +6.5%", "HP +508"] },
          ],
        },
        {
          id: "arlecchino",
          name: "Arlecchino",
          role: "Lv.90 · C2 · Pyro",
          meta: "Crimson Moon's Semblance R1 · 4pc Whimsy · 228.1 CV",
          badge: "C2",
          colorA: "#ff5c6c",
          colorB: "#6e1326",
          stats: [
            { label: "ATK", value: "2,485" },
            { label: "CRIT Rate", value: "84.2%" },
            { label: "CRIT DMG", value: "224.8%" },
            { label: "Elemental Mastery", value: "98" },
            { label: "Pyro DMG", value: "46.6%" },
            { label: "Talents", value: "10 / 9 / 9" },
          ],
          gearTitle: "Artifacts (Fragment of Harmonic Whimsy)",
          gear: [
            { name: "Flower · Harmonious Symphony", main: "HP +4,780", cv: "44.1 CV", subs: ["CRIT Rate +10.5%", "CRIT DMG +23.1%", "ATK% +5.3%"] },
            { name: "Sands · Epoch of Decision", main: "ATK% 46.6%", cv: "39.7 CV", subs: ["CRIT DMG +26.4%", "CRIT Rate +6.6%", "EM +40"] },
            { name: "Goblet · Rhapsody of Whimsy", main: "Pyro DMG 46.6%", cv: "40.4 CV", subs: ["CRIT Rate +11.3%", "CRIT DMG +17.9%", "ATK% +9.9%"] },
          ],
        },
        {
          id: "furina",
          name: "Furina",
          role: "Lv.90 · C2 · Hydro",
          meta: "Splendor of Tranquil Waters · 4pc Golden Troupe",
          badge: "C2",
          colorA: "#72d6ff",
          colorB: "#3a49c9",
          stats: [
            { label: "Max HP", value: "39,420" },
            { label: "CRIT Rate", value: "76.5%" },
            { label: "CRIT DMG", value: "212.0%" },
            { label: "Energy Recharge", value: "174.2%" },
            { label: "Hydro DMG", value: "46.6%" },
            { label: "Talents", value: "6 / 10 / 10" },
          ],
          gearTitle: "Artifacts (Golden Troupe)",
          gear: [
            { name: "Flower · Song of Life", main: "HP +4,780", cv: "41.8 CV", subs: ["CRIT DMG +22.5%", "CRIT Rate +9.7%", "ER +11.7%"] },
            { name: "Sands · Era's Prelude", main: "ER 51.8%", cv: "38.2 CV", subs: ["CRIT Rate +10.1%", "CRIT DMG +18.0%", "HP% +14.0%"] },
          ],
        },
      ],
      matches: [
        { map: "Abyss 12-1", agent: "Neuvillette + Furina", kda: "3★ Clear", result: "48s Combined", win: true },
        { map: "Abyss 12-2", agent: "Arlecchino + Yelan", kda: "3★ Clear", result: "54s Combined", win: true },
        { map: "Abyss 12-3", agent: "Neuvillette Hyper", kda: "3★ Clear", result: "62s Combined", win: true },
        { map: "Imaginarium Act 10", agent: "Hydro / Pyro / Anemo", kda: "10 / 10", result: "Stella Complete", win: true },
      ],
    },

    wuwa: {
      id: "wuwa",
      name: "Wuthering Waves",
      short: "WW",
      theme: "wuwa",
      badge: "Rover Showcase",
      platforms: ["UL74", "S3P8"],
      hours: 460,
      summary:
        "Resonator build showcase tracking Union Level, Tower of Adversity crests, Sonata Echo sets, and weapon refinements.",
      ctaLabel: "30/30 Crests",
      switcherSubtitle: "UL 74 · ToA 30/30",
      accent: "#f0b254",
      quickStats: [
        { label: "Union Lv", value: "74" },
        { label: "Sol3 Phase", value: "Rank 8" },
        { label: "ToA", value: "30 / 30" },
        { label: "Trophies", value: "100%" },
      ],
      showcaseHeading: "Resonator & Echo Builds",
      activityHeading: "Tower of Adversity & Hologram",
      activity: {
        badge: "Hazard Tower · 30/30",
        title: "Jinhsi + Zhezhi + Shorekeeper",
        metricMain: "18,450 Score",
        metricSub: "Crownless Hologram VI Cleared",
        thumbText: "WUWA",
      },
      characters: [
        {
          id: "jinhsi",
          name: "Jinhsi",
          role: "Lv.90 · S1 · Spectro",
          meta: "Ages of Harvest R1 · 5pc Celestial Light · Jué 4-Cost",
          badge: "S1",
          colorA: "#f6d37b",
          colorB: "#a8622a",
          stats: [
            { label: "ATK", value: "2,390" },
            { label: "CRIT Rate", value: "78.4%" },
            { label: "CRIT DMG", value: "276.2%" },
            { label: "Energy Regen", value: "126.8%" },
            { label: "Spectro DMG", value: "72.0%" },
            { label: "Skill DMG", value: "34.2%" },
          ],
          gearTitle: "Sonata Echoes (Celestial Light 4-3-3-1-1)",
          gear: [
            { name: "Cost 4 · Jué (Main Echo)", main: "CRIT DMG +44%", cv: "Double Crit", subs: ["CRIT Rate +9.3%", "CRIT DMG +19.8%", "Skill DMG +9.4%"] },
            { name: "Cost 3 · Lightcrusher", main: "Spectro DMG +30%", cv: "Double Crit", subs: ["CRIT Rate +8.7%", "CRIT DMG +16.2%", "ATK% +8.6%"] },
            { name: "Cost 3 · Cyan-Feathered Heron", main: "Spectro DMG +30%", cv: "Double Crit", subs: ["CRIT Rate +7.5%", "CRIT DMG +18.6%", "ER +10.0%"] },
          ],
        },
        {
          id: "camellya",
          name: "Camellya",
          role: "Lv.90 · S2 · Havoc",
          meta: "Red Spring R1 · 5pc Sun-Sinking Eclipse",
          badge: "S2",
          colorA: "#ff6685",
          colorB: "#54183a",
          stats: [
            { label: "ATK", value: "2,240" },
            { label: "CRIT Rate", value: "74.9%" },
            { label: "CRIT DMG", value: "268.4%" },
            { label: "Basic ATK", value: "41.5%" },
            { label: "Havoc DMG", value: "70.0%" },
            { label: "Forte Lv", value: "10 / 10 / 10" },
          ],
          gearTitle: "Sonata Echoes (Sun-Sinking Eclipse)",
          gear: [
            { name: "Cost 4 · Dreamless", main: "CRIT DMG +44%", cv: "Double Crit", subs: ["CRIT Rate +9.9%", "CRIT DMG +17.4%", "Basic ATK +10.1%"] },
            { name: "Cost 3 · Tambourinist", main: "Havoc DMG +30%", cv: "Double Crit", subs: ["CRIT Rate +8.1%", "CRIT DMG +18.0%", "ATK% +9.4%"] },
          ],
        },
        {
          id: "changli",
          name: "Changli",
          role: "Lv.90 · S0 · Fusion",
          meta: "Blazing Brilliance R1 · 5pc Molten Rift",
          badge: "S0",
          colorA: "#ff8c42",
          colorB: "#8f231e",
          stats: [
            { label: "ATK", value: "2,310" },
            { label: "CRIT Rate", value: "71.2%" },
            { label: "CRIT DMG", value: "272.0%" },
            { label: "Energy Regen", value: "130.4%" },
            { label: "Fusion DMG", value: "70.0%" },
            { label: "Skill DMG", value: "28.6%" },
          ],
          gearTitle: "Sonata Echoes (Molten Rift)",
          gear: [
            { name: "Cost 4 · Inferno Rider", main: "CRIT Rate +22%", cv: "Double Crit", subs: ["CRIT DMG +20.4%", "CRIT Rate +7.5%", "Skill DMG +8.6%"] },
          ],
        },
      ],
      matches: [
        { map: "Hazard Tower 1", agent: "Jinhsi Hypercarry", kda: "3★ Crest", result: "1:44 Remaining", win: true },
        { map: "Overdrive Zone", agent: "Camellya Quickswap", kda: "3★ Crest", result: "2:08 Remaining", win: true },
        { map: "Hologram: Crownless VI", agent: "Changli + Shorekeeper", kda: "No-Hit Phase 2", result: "Cleared", win: true },
      ],
    },

    nte: {
      id: "nte",
      name: "NTE: Neverness",
      short: "NTE",
      theme: "nte",
      badge: "Anomaly Hub",
      platforms: ["EL58", "S+"],
      hours: 320,
      summary:
        "Neverness to Everness player card showing Esper squad builds, Anomaly Resonance, Hethereau City exploration, and vehicle tuning.",
      ctaLabel: "Rank S+ Clear",
      switcherSubtitle: "Eclosion 58 · S+ Rank",
      accent: "#e96699",
      quickStats: [
        { label: "Eclosion", value: "Lv. 58" },
        { label: "Districts", value: "96%" },
        { label: "Containment", value: "Rank S+" },
        { label: "Garage", value: "12 Cars" },
      ],
      showcaseHeading: "Esper Squad & Anomaly Gear",
      activityHeading: "Containment & Street Pursuit Log",
      activity: {
        badge: "Hethereau Core · Rank S+",
        title: "Mint + Skia + Nanally Trio",
        metricMain: "99.4% Sync",
        metricSub: "Anomaly Containment Time: 01:18",
        thumbText: "NTE",
      },
      characters: [
        {
          id: "mint",
          name: "Mint",
          role: "Lv.80 · E2 · Gale Esper",
          meta: "Twin Cyclone Arc · 4pc Metro Surge · High Mobility",
          badge: "E2",
          colorA: "#58e8c8",
          colorB: "#1e5c6b",
          stats: [
            { label: "Anomaly ATK", value: "2,180" },
            { label: "CRIT Rate", value: "75.6%" },
            { label: "CRIT DMG", value: "218.0%" },
            { label: "Resonance Flux", value: "148%" },
            { label: "Speed Tier", value: "S+" },
            { label: "Skills", value: "9 / 9 / 9" },
          ],
          gearTitle: "Esper Arc & Containment Modules",
          gear: [
            { name: "Arc Core · Neon Gale", main: "CRIT DMG +42%", cv: "Rank S", subs: ["CRIT Rate +10.2%", "Flux +14%", "ATK% +9.1%"] },
            { name: "Drive · Hethereau Relay", main: "Gale DMG +34%", cv: "Rank S", subs: ["CRIT DMG +18.4%", "Dash Cooldown -8%"] },
          ],
        },
        {
          id: "skia",
          name: "Skia",
          role: "Lv.80 · E1 · Volt Esper",
          meta: "Overclocked Railblade · 4pc Neon Distortion",
          badge: "E1",
          colorA: "#d870ff",
          colorB: "#5a1a7a",
          stats: [
            { label: "Anomaly ATK", value: "2,340" },
            { label: "CRIT Rate", value: "72.0%" },
            { label: "CRIT DMG", value: "234.5%" },
            { label: "Resonance Flux", value: "132%" },
            { label: "Break Bonus", value: "44%" },
            { label: "Skills", value: "9 / 10 / 9" },
          ],
          gearTitle: "Esper Arc & Containment Modules",
          gear: [
            { name: "Arc Core · Voltage Edge", main: "CRIT Rate +24%", cv: "Rank S+", subs: ["CRIT DMG +22.0%", "Volt DMG +12%", "ATK +74"] },
          ],
        },
        {
          id: "nanally",
          name: "Nanally",
          role: "Lv.80 · E0 · Pyro Esper",
          meta: "Crimson Striker · 4pc Urban Ember",
          badge: "E0",
          colorA: "#ff6363",
          colorB: "#871b28",
          stats: [
            { label: "Anomaly ATK", value: "2,115" },
            { label: "CRIT Rate", value: "69.5%" },
            { label: "CRIT DMG", value: "205.0%" },
            { label: "Resonance Flux", value: "140%" },
            { label: "Burst DMG", value: "38%" },
            { label: "Skills", value: "8 / 9 / 9" },
          ],
          gearTitle: "Esper Arc & Containment Modules",
          gear: [
            { name: "Arc Core · Ember Burst", main: "Pyro DMG +34%", cv: "Rank S", subs: ["CRIT Rate +9.4%", "CRIT DMG +16.5%"] },
          ],
        },
      ],
      matches: [
        { map: "Metro Line Anomaly 04", agent: "Mint + Skia", kda: "Rank S+", result: "01:18 Clear", win: true },
        { map: "Bridge District Drift", agent: "Apex Coupe GT", kda: "1st Place", result: "02:04 Lap", win: true },
        { map: "Tower Containment IX", agent: "Nanally + Mint", kda: "Rank S", result: "No Knockouts", win: true },
      ],
    },
  };

  const SQUAD_FRIENDS = [
    { name: "Kuro", game: "Valorant", status: "ingame", badge: "In Game", hue: "#ff6b63" },
    { name: "Aether", game: "Genshin", status: "online", badge: "", hue: "#6fb3ff" },
    { name: "Rover", game: "WuWa", status: "online", badge: "", hue: "#f0b254" },
    { name: "Mira", game: "NTE", status: "online", badge: "", hue: "#e96699" },
    { name: "Zed", game: "Valorant", status: "online", badge: "", hue: "#7be495" },
  ];

  const SQUAD_LOBBIES = [
    { name: "5-Stack", hue: "#ff8c69" },
    { name: "Abyss", hue: "#72b6ff" },
  ];

  const state = {
    activeGameId: "valorant",
    searchQuery: "",
    showcaseOffset: 0,
    profile: loadProfile(),
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.name && parsed.uids) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return structuredClone(PRESET_PROFILES.abhishek);
  }

  function saveProfile(profile) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }

  const els = {
    greetingPrefix: document.getElementById("greeting-prefix"),
    playerDisplayName: document.getElementById("player-display-name"),
    activeUidPill: document.getElementById("active-uid-pill"),
    globalSearch: document.getElementById("global-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    heroCard: document.getElementById("hero-card"),
    heroDots: document.getElementById("hero-dots"),
    heroBadgeText: document.getElementById("hero-badge-text"),
    heroPlatform1: document.getElementById("hero-platform-1"),
    heroPlatform2: document.getElementById("hero-platform-2"),
    heroTitle: document.getElementById("hero-title"),
    heroSummary: document.getElementById("hero-summary"),
    heroQuickStats: document.getElementById("hero-quick-stats"),
    heroAvatarCluster: document.getElementById("hero-avatar-cluster"),
    heroCtaLabel: document.getElementById("hero-cta-label"),
    heroInspectBtn: document.getElementById("hero-inspect-btn"),
    heroArtwork: document.getElementById("hero-artwork"),
    showcaseHeading: document.getElementById("showcase-heading"),
    showcaseStrip: document.getElementById("showcase-strip"),
    stripNextBtn: document.getElementById("strip-next-btn"),
    seeMoreShowcaseBtn: document.getElementById("see-more-showcase-btn"),
    activityHeading: document.getElementById("activity-heading"),
    activityCard: document.getElementById("activity-card"),
    seeMoreActivityBtn: document.getElementById("see-more-activity-btn"),
    gameSwitcherList: document.getElementById("game-switcher-list"),
    totalHoursValue: document.getElementById("total-hours-value"),
    blobSubLabel: document.getElementById("blob-sub-label"),
    miniGameHours: document.getElementById("mini-game-hours"),
    statsBreakdownBtn: document.getElementById("stats-breakdown-btn"),
    selfAvatarSlot: document.getElementById("self-avatar-slot"),
    squadFriendsList: document.getElementById("squad-friends-list"),
    squadLobbiesList: document.getElementById("squad-lobbies-list"),
    inspectorModal: document.getElementById("inspector-modal"),
    inspectorEyebrow: document.getElementById("inspector-eyebrow"),
    inspectorTitle: document.getElementById("inspector-title"),
    inspectorBody: document.getElementById("inspector-body"),
    closeInspectorBtn: document.getElementById("close-inspector-btn"),
    profileModal: document.getElementById("profile-modal"),
    profileForm: document.getElementById("profile-form"),
    closeProfileBtn: document.getElementById("close-profile-btn"),
    resetProfileBtn: document.getElementById("reset-profile-btn"),
    inputPlayerName: document.getElementById("input-player-name"),
    inputValId: document.getElementById("input-val-id"),
    inputGenshinUid: document.getElementById("input-genshin-uid"),
    inputWuwaUid: document.getElementById("input-wuwa-uid"),
    inputNteUid: document.getElementById("input-nte-uid"),
    presetSelect: document.getElementById("preset-profile-select"),
    toastStack: document.getElementById("toast-stack"),
  };

  function getGreetingPrefix() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning,";
    if (h < 17) return "Good afternoon,";
    return "Good evening,";
  }

  function avatarSvg(initials, bgHex) {
    return `
      <svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
        <defs>
          <linearGradient id="av-${initials}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${bgHex}"/>
            <stop offset="100%" stop-color="#260c10"/>
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="32" fill="url(#av-${initials})"/>
        <circle cx="32" cy="24" r="10" fill="#fce8e6" opacity="0.92"/>
        <path d="M14 54c3-11 11-15 18-15s15 4 18 15" fill="#fce8e6" opacity="0.88"/>
      </svg>
    `;
  }

  function heroArtworkSvg(gameId) {
    if (gameId === "valorant") {
      return `
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="valJacket" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#9e5cf6"/>
              <stop offset="100%" stop-color="#4e2396"/>
            </linearGradient>
            <linearGradient id="valVest" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#b8f24d"/>
              <stop offset="100%" stop-color="#4c8c2b"/>
            </linearGradient>
          </defs>
          <circle cx="96" cy="148" r="48" fill="#ffd94a" opacity="0.95"/>
          <ellipse cx="82" cy="144" rx="7" ry="10" fill="#231218"/>
          <ellipse cx="106" cy="144" rx="7" ry="10" fill="#231218"/>
          <path d="M236 135c26-26 60 12 48 56-10 34-44 48-68 24z" fill="#3a86ff" opacity="0.9"/>
          <circle cx="255" cy="162" r="12" fill="#98f5ff"/>
          <path d="M108 310l18-115c6-26 30-42 62-42 35 0 60 20 68 54l16 103H108Z" fill="url(#valJacket)"/>
          <path d="M138 175h88l-10 135h-68l-10-135Z" fill="url(#valVest)"/>
          <circle cx="182" cy="242" r="24" fill="#1e2d1b" stroke="#a6ff4d" stroke-width="4"/>
          <circle cx="182" cy="242" r="10" fill="#82ff4d"/>
          <path d="M150 96c0-26 20-44 42-44s38 18 38 44c0 24-16 48-38 48s-42-24-42-48Z" fill="#e5a27e"/>
          <path d="M148 84c6-28 28-40 50-36 18 3 32 16 34 34-18-8-46-12-84 2Z" fill="#d9ff3f"/>
          <path d="M168 98l12 4m18-4l12 2" stroke="#2d1717" stroke-width="3.5" stroke-linecap="round"/>
          <path d="M178 122c8 6 18 6 24-1" stroke="#7c362e" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `;
    }
    if (gameId === "genshin") {
      return `
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <circle cx="180" cy="145" r="88" stroke="#9ad8ff" stroke-width="3" stroke-dasharray="10 8" opacity="0.55"/>
          <path d="M180 44l14 34 36 6-26 24 6 36-30-18-30 18 6-36-26-24 36-6 14-34Z" fill="#a8e4ff" opacity="0.25"/>
          <path d="M98 310l26-128c8-28 32-44 62-44s54 16 62 44l24 128H98Z" fill="#21356e"/>
          <path d="M138 158l48 152h-56l-18-112 26-40Z" fill="#53a4f5"/>
          <path d="M152 94c0-24 16-42 36-42s36 18 36 42-16 46-36 46-36-22-36-46Z" fill="#f7d6c6"/>
          <path d="M142 98c4-38 28-56 54-52 24 4 40 24 38 64-10-16-24-28-48-30-18 8-30 18-44 18Z" fill="#e9f2ff"/>
          <path d="M214 96l26 42-14 8-22-34z" fill="#63c5ff"/>
          <circle cx="188" cy="214" r="18" fill="#4cc3ff" stroke="#fff5d6" stroke-width="3"/>
        </svg>
      `;
    }
    if (gameId === "wuwa") {
      return `
        <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
          <path d="M68 232C98 110 198 62 276 92c-34 52-52 108-42 184L68 232Z" fill="#f6d37b" opacity="0.2"/>
          <path d="M104 310l20-124c8-26 30-42 60-42s52 16 60 42l22 124H104Z" fill="#45221d"/>
          <path d="M148 156h72l-18 154h-36l-18-154Z" fill="#e8ae54"/>
          <path d="M150 96c0-24 16-40 36-40s36 16 36 40-16 44-36 44-36-20-36-44Z" fill="#f6d5c4"/>
          <path d="M140 94c4-34 26-50 52-48 26 2 42 22 40 58-14-14-30-22-48-22-18 6-30 14-44 12Z" fill="#f9f3e8"/>
          <path d="M186 40l12 22-12 8-12-8 12-22Z" fill="#ffd978"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <rect x="112" y="54" width="150" height="150" rx="34" transform="rotate(14 187 129)" stroke="#ff7ab8" stroke-width="3" opacity="0.45"/>
        <path d="M104 310l20-126c8-26 30-40 60-40s52 14 60 40l22 126H104Z" fill="#3a1632"/>
        <path d="M138 164l46 28 46-28-14 146h-64l-14-146Z" fill="#e95f97"/>
        <path d="M150 94c0-24 16-40 36-40s36 16 36 40-16 44-36 44-36-20-36-44Z" fill="#f7d5ca"/>
        <path d="M142 90c6-32 26-48 50-46 24 2 40 20 38 54-16-14-34-18-52-16-16 4-26 10-36 8Z" fill="#5ce8c6"/>
        <circle cx="184" cy="224" r="16" fill="#5ce8c6" stroke="#fff" stroke-width="3"/>
      </svg>
    `;
  }

  function characterCardArtSvg(char) {
    return `
      <svg viewBox="0 0 220 180" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cg-${char.id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="${char.colorA}"/>
            <stop offset="100%" stop-color="${char.colorB}"/>
          </linearGradient>
        </defs>
        <rect width="220" height="180" fill="url(#cg-${char.id})"/>
        <circle cx="164" cy="48" r="56" fill="#ffffff" opacity="0.16"/>
        <path d="M110 180c10-54 34-84 68-84 20 0 34 8 42 22v62H110Z" fill="#170609" opacity="0.45"/>
      </svg>
    `;
  }

  function gameThumbSvg(game) {
    return `
      <svg viewBox="0 0 48 48" width="100%" height="100%" aria-hidden="true">
        <rect width="48" height="48" rx="12" fill="${game.accent}"/>
        <circle cx="36" cy="12" r="12" fill="#fff" opacity="0.22"/>
        <text x="24" y="29" text-anchor="middle" fill="#1c080b" font-size="13" font-weight="800" font-family="Space Grotesk, sans-serif">${game.short}</text>
      </svg>
    `;
  }

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    els.toastStack.appendChild(toast);
    if (window.gsap) {
      window.gsap.fromTo(toast, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28, ease: "power2.out" });
    }
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  function renderHeader() {
    const game = GAMES[state.activeGameId];
    els.greetingPrefix.textContent = getGreetingPrefix();
    els.playerDisplayName.textContent = state.profile.name.toUpperCase();
    els.activeUidPill.textContent = state.profile.uids[game.id];
  }

  function renderHero() {
    const game = GAMES[state.activeGameId];
    const uid = state.profile.uids[game.id];
    els.heroCard.setAttribute("data-theme", game.theme);
    els.heroBadgeText.textContent = game.badge;
    els.heroPlatform1.textContent = game.platforms[0];
    els.heroPlatform2.textContent = game.platforms[1];
    els.heroTitle.textContent = game.name;
    els.heroSummary.textContent = `${game.summary} Active ID: ${uid}.`;
    els.heroCtaLabel.textContent = game.ctaLabel;

    els.heroQuickStats.innerHTML = game.quickStats
      .map((s) => `<span class="quick-stat-chip">${s.label}:<strong>${s.value}</strong></span>`)
      .join("");

    els.heroAvatarCluster.innerHTML = game.characters
      .slice(0, 3)
      .map(
        (c) =>
          `<span class="cluster-dot" style="background:linear-gradient(135deg,${c.colorA},${c.colorB})" title="${c.name}"></span>`
      )
      .join("");

    els.heroArtwork.innerHTML = heroArtworkSvg(game.id);

    const gameKeys = Object.keys(GAMES);
    els.heroDots.innerHTML = gameKeys
      .map(
        (k) =>
          `<button class="hero-dot ${k === state.activeGameId ? "is-active" : ""}" data-select-game="${k}" aria-label="Switch to ${GAMES[k].name}"></button>`
      )
      .join("");
  }

  function getFilteredCharacters(game) {
    const q = state.searchQuery.trim().toLowerCase();
    if (!q) return game.characters;
    return game.characters.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.role.toLowerCase().includes(q) ||
        c.meta.toLowerCase().includes(q) ||
        c.gear.some((g) => g.name.toLowerCase().includes(q))
    );
  }

  function renderShowcase() {
    const game = GAMES[state.activeGameId];
    els.showcaseHeading.textContent = game.showcaseHeading;
    const list = getFilteredCharacters(game);

    if (list.length === 0) {
      els.showcaseStrip.innerHTML = `
        <div class="showcase-card" style="grid-column: 1 / -1; min-height: 140px;">
          <div class="showcase-card-body">
            <h3 class="showcase-card-title">No matching characters in ${game.name}</h3>
            <p class="showcase-card-meta">Try clearing the search bar or switching to another game profile.</p>
          </div>
        </div>`;
      return;
    }

    const rotated = list.map((_, idx) => list[(idx + state.showcaseOffset) % list.length]);
    els.showcaseStrip.innerHTML = rotated
      .slice(0, 3)
      .map(
        (char, idx) => `
          <button class="showcase-card ${idx === 0 ? "is-featured-tilt" : ""}" data-inspect-char="${char.id}" title="Inspect ${char.name} build">
            <div class="showcase-card-art">${characterCardArtSvg(char)}</div>
            <div class="showcase-card-top">
              <span class="showcase-play-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </span>
              <span class="showcase-tag-pill">${char.badge}</span>
            </div>
            <div class="showcase-card-body">
              <h3 class="showcase-card-title">${char.name}</h3>
              <p class="showcase-card-meta">${char.meta}</p>
              <div class="showcase-card-stats">
                <span>${char.role}</span>
                <span>Inspect &rarr;</span>
              </div>
            </div>
          </button>
        `
      )
      .join("");
  }

  function renderActivity() {
    const game = GAMES[state.activeGameId];
    els.activityHeading.textContent = game.activityHeading;
    const act = game.activity;
    els.activityCard.innerHTML = `
      <div class="activity-left">
        <div class="activity-thumb">${act.thumbText}</div>
        <div class="activity-info">
          <h3>${act.title}</h3>
          <span class="activity-badge">${act.badge}</span>
        </div>
      </div>
      <div class="activity-metrics">
        <strong>${act.metricMain}</strong>
        <span>${act.metricSub}</span>
      </div>
      <div class="activity-actions">
        <button class="circle-action-coral" id="activity-inspect-btn" title="Open Match &amp; Endgame Log" aria-label="Open Match and Endgame Log">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
        </button>
        <button class="circle-action-light" id="activity-copy-uid-btn" title="Copy Active UID" aria-label="Copy Active UID">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        </button>
      </div>
    `;
  }

  function renderGameSwitcher() {
    const list = Object.values(GAMES);
    els.gameSwitcherList.innerHTML = list
      .map(
        (g) => `
          <button class="game-switch-item ${g.id === state.activeGameId ? "is-active" : ""}" data-select-game="${g.id}" role="option" aria-selected="${g.id === state.activeGameId}">
            <div class="game-switch-thumb">${gameThumbSvg(g)}</div>
            <div class="game-switch-text">
              <strong>${g.name}</strong>
              <span>${g.switcherSubtitle}</span>
            </div>
            <span class="game-switch-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </span>
          </button>
        `
      )
      .join("");
  }

  function renderStatisticCard() {
    const gamesList = Object.values(GAMES);
    const total = gamesList.reduce((acc, g) => acc + g.hours, 0);
    els.totalHoursValue.textContent = `${total.toLocaleString()}h`;
    els.blobSubLabel.textContent = `${gamesList.length} Linked Profiles`;

    const topThree = [GAMES.valorant, GAMES.genshin, GAMES.wuwa];
    els.miniGameHours.innerHTML = topThree
      .map(
        (g) => `
          <button class="mini-hour-pill" data-select-game="${g.id}" title="Switch to ${g.name}">
            <span class="mini-hour-badge" style="background:${g.accent}; color:#1c080b;">${g.short}</span>
            <span>${g.hours}h</span>
          </button>
        `
      )
      .join("");
  }

  function renderSquadRail() {
    els.selfAvatarSlot.innerHTML = avatarSvg("SELF", "#e7534d");
    els.squadFriendsList.innerHTML = SQUAD_FRIENDS.map(
      (f, idx) => `
        <button class="squad-friend-btn" data-friend-name="${f.name}" data-friend-game="${f.game}" title="${f.name} · ${f.game}">
          <div class="avatar-svg">${avatarSvg(`F${idx}`, f.hue)}</div>
          <span class="status-dot ${f.status}"></span>
          ${f.badge ? `<span class="squad-friend-tag">${f.badge}</span>` : ""}
        </button>
      `
    ).join("");

    els.squadLobbiesList.innerHTML = SQUAD_LOBBIES.map(
      (l, idx) => `
        <button class="squad-friend-btn" data-lobby-name="${l.name}" title="${l.name} Squad">
          <div class="avatar-svg">${avatarSvg(`L${idx}`, l.hue)}</div>
        </button>
      `
    ).join("");
  }

  function updateRailActiveState() {
    document.querySelectorAll("[data-game-shortcut]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-game-shortcut") === state.activeGameId);
    });
  }

  function openInspector(charId = null, tab = "character") {
    const game = GAMES[state.activeGameId];
    const selectedChar = game.characters.find((c) => c.id === charId) || game.characters[0];
    els.inspectorEyebrow.textContent = `${game.name.toUpperCase()} · ID ${state.profile.uids[game.id]}`;
    els.inspectorTitle.textContent = tab === "matches" ? `${game.name} — Match & Endgame Breakdown` : `${selectedChar.name} — ${selectedChar.role}`;

    const charTabs = game.characters
      .map(
        (c) => `
          <button class="inspector-tab ${tab === "character" && c.id === selectedChar.id ? "is-active" : ""}" data-modal-char="${c.id}">
            ${c.name} (${c.badge})
          </button>
        `
      )
      .join("");

    const matchTab = `
      <button class="inspector-tab ${tab === "matches" ? "is-active" : ""}" data-modal-matches="true">
        Recent Matches / Clears
      </button>
    `;

    let bodyHtml = `<div class="inspector-tabs">${charTabs}${matchTab}</div>`;

    if (tab === "matches") {
      bodyHtml += `
        <div class="match-table">
          ${game.matches
            .map(
              (m) => `
                <div class="match-row ${m.win ? "win" : "loss"}">
                  <strong>${m.map}</strong>
                  <span>${m.agent}</span>
                  <span>${m.kda}</span>
                  <strong style="color:${m.win ? "#7af2a8" : "#ff857e"}">${m.result}</strong>
                </div>
              `
            )
            .join("")}
        </div>
      `;
    } else {
      bodyHtml += `
        <div class="enka-grid">
          <div class="enka-hero-box">
            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
              <div>
                <h3 style="margin:0 0 4px; font-size:1.25rem;">${selectedChar.name}</h3>
                <p style="margin:0; font-size:0.8rem; color:var(--text-soft);">${selectedChar.meta}</p>
              </div>
              <span class="pill-badge pill-cream">${selectedChar.badge}</span>
            </div>
            <div class="enka-stat-list">
              ${selectedChar.stats
                .map(
                  (st) => `
                    <div class="enka-stat-row">
                      <span>${st.label}</span>
                      <strong>${st.value}</strong>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
          <div class="enka-artifacts-box">
            <h3 style="margin:0 0 12px; font-size:0.96rem;">${selectedChar.gearTitle}</h3>
            <div class="artifact-list">
              ${selectedChar.gear
                .map(
                  (g) => `
                    <div class="artifact-card">
                      <div class="artifact-head">
                        <strong>${g.name}</strong>
                        <span class="cv-pill">${g.cv}</span>
                      </div>
                      <div style="font-size:0.74rem; color:#ff9e96; margin-bottom:6px; font-weight:700;">Main: ${g.main}</div>
                      <div class="artifact-subs">
                        ${g.subs.map((sub) => `<span class="sub-chip">${sub}</span>`).join("")}
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          </div>
        </div>
      `;
    }

    els.inspectorBody.innerHTML = bodyHtml;
    els.inspectorModal.hidden = false;

    if (window.gsap) {
      window.gsap.fromTo(
        els.inspectorModal.querySelector(".modal-panel"),
        { y: 18, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: "power2.out" }
      );
    }
  }

  function openProfileModal() {
    els.inputPlayerName.value = state.profile.name;
    els.inputValId.value = state.profile.uids.valorant;
    els.inputGenshinUid.value = state.profile.uids.genshin;
    els.inputWuwaUid.value = state.profile.uids.wuwa;
    els.inputNteUid.value = state.profile.uids.nte;
    els.presetSelect.value = "custom";
    els.profileModal.hidden = false;
  }

  function switchGame(gameId, animate = true) {
    if (!GAMES[gameId]) return;
    state.activeGameId = gameId;
    state.showcaseOffset = 0;
    renderAll();

    if (animate && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.gsap.fromTo(
        "#hero-card",
        { y: 8, opacity: 0.72 },
        { y: 0, opacity: 1, duration: 0.35, ease: "power2.out" }
      );
      window.gsap.fromTo(
        "#hero-artwork",
        { x: 24, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.42, ease: "power3.out" }
      );
      window.gsap.fromTo(
        ".showcase-card",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.32, stagger: 0.06, ease: "power2.out" }
      );
    }
  }

  function renderAll() {
    renderHeader();
    renderHero();
    renderShowcase();
    renderActivity();
    renderGameSwitcher();
    renderStatisticCard();
    updateRailActiveState();
  }

  function runInitialAnimation() {
    if (!window.gsap || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    tl.from(".dashboard-shell", { y: 16, opacity: 0, duration: 0.45 })
      .from(".hero-card", { y: 14, opacity: 0, duration: 0.38 }, "-=0.25")
      .from(".showcase-card", { y: 16, opacity: 0, stagger: 0.08, duration: 0.35 }, "-=0.2")
      .from(".game-switch-item", { x: 14, opacity: 0, stagger: 0.06, duration: 0.3 }, "-=0.3");
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const selectGameBtn = e.target.closest("[data-select-game]");
      if (selectGameBtn) {
        switchGame(selectGameBtn.getAttribute("data-select-game"));
        return;
      }

      const shortcutBtn = e.target.closest("[data-game-shortcut]");
      if (shortcutBtn) {
        switchGame(shortcutBtn.getAttribute("data-game-shortcut"));
        return;
      }

      const inspectCharBtn = e.target.closest("[data-inspect-char]");
      if (inspectCharBtn) {
        openInspector(inspectCharBtn.getAttribute("data-inspect-char"), "character");
        return;
      }

      const modalCharBtn = e.target.closest("[data-modal-char]");
      if (modalCharBtn) {
        openInspector(modalCharBtn.getAttribute("data-modal-char"), "character");
        return;
      }

      if (e.target.closest("[data-modal-matches]")) {
        openInspector(null, "matches");
        return;
      }

      if (e.target.closest("#activity-inspect-btn")) {
        openInspector(null, "matches");
        return;
      }

      if (e.target.closest("#activity-copy-uid-btn")) {
        const game = GAMES[state.activeGameId];
        const uid = state.profile.uids[game.id];
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(uid).catch(() => {});
        }
        showToast(`Copied ${game.name} ID: ${uid}`);
        return;
      }

      const friendBtn = e.target.closest("[data-friend-name]");
      if (friendBtn) {
        showToast(`${friendBtn.getAttribute("data-friend-name")} is active in ${friendBtn.getAttribute("data-friend-game")}`);
        return;
      }

      const lobbyBtn = e.target.closest("[data-lobby-name]");
      if (lobbyBtn) {
        showToast(`${lobbyBtn.getAttribute("data-lobby-name")} squad channel ready`);
        return;
      }
    });

    els.stripNextBtn.addEventListener("click", () => {
      const len = GAMES[state.activeGameId].characters.length;
      state.showcaseOffset = (state.showcaseOffset + 1) % len;
      renderShowcase();
    });

    els.heroInspectBtn.addEventListener("click", () => openInspector(null, "matches"));
    els.seeMoreShowcaseBtn.addEventListener("click", () => openInspector(null, "character"));
    els.seeMoreActivityBtn.addEventListener("click", () => openInspector(null, "matches"));
    els.statsBreakdownBtn.addEventListener("click", () => openInspector(null, "matches"));
    document.getElementById("open-full-stats-btn").addEventListener("click", () => openInspector(null, "character"));
    document.getElementById("brand-reset").addEventListener("click", () => switchGame("valorant"));
    document.getElementById("alerts-btn").addEventListener("click", () => {
      showToast("All 4 profiles synced: Valorant, Genshin (Enka), WuWa & NTE.");
    });

    els.globalSearch.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      els.searchClearBtn.hidden = !state.searchQuery;
      renderShowcase();
    });

    els.searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.globalSearch.value = "";
      els.searchClearBtn.hidden = true;
      renderShowcase();
    });

    document.getElementById("open-uid-modal-btn").addEventListener("click", openProfileModal);
    document.getElementById("edit-profile-trigger").addEventListener("click", openProfileModal);
    document.getElementById("sync-profile-btn").addEventListener("click", openProfileModal);

    els.presetSelect.addEventListener("change", (e) => {
      const preset = PRESET_PROFILES[e.target.value];
      if (!preset) return;
      els.inputPlayerName.value = preset.name;
      els.inputValId.value = preset.uids.valorant;
      els.inputGenshinUid.value = preset.uids.genshin;
      els.inputWuwaUid.value = preset.uids.wuwa;
      els.inputNteUid.value = preset.uids.nte;
    });

    els.profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile = {
        name: els.inputPlayerName.value.trim() || "ABHISHEK",
        uids: {
          valorant: els.inputValId.value.trim() || "Abhi#IND",
          genshin: els.inputGenshinUid.value.trim() || "804192650",
          wuwa: els.inputWuwaUid.value.trim() || "901482311",
          nte: els.inputNteUid.value.trim() || "770194520",
        },
      };
      saveProfile(state.profile);
      els.profileModal.hidden = true;
      renderHeader();
      renderHero();
      showToast(`Profile updated for ${state.profile.name}`);
    });

    els.resetProfileBtn.addEventListener("click", () => {
      state.profile = structuredClone(PRESET_PROFILES.abhishek);
      saveProfile(state.profile);
      els.profileModal.hidden = true;
      renderHeader();
      renderHero();
      showToast("Restored default game UIDs");
    });

    els.closeInspectorBtn.addEventListener("click", () => (els.inspectorModal.hidden = true));
    els.closeProfileBtn.addEventListener("click", () => (els.profileModal.hidden = true));

    els.inspectorModal.addEventListener("click", (e) => {
      if (e.target === els.inspectorModal) els.inspectorModal.hidden = true;
    });

    els.profileModal.addEventListener("click", (e) => {
      if (e.target === els.profileModal) els.profileModal.hidden = true;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        els.inspectorModal.hidden = true;
        els.profileModal.hidden = true;
      }
    });
  }

  renderSquadRail();
  renderAll();
  bindEvents();
  runInitialAnimation();
})();
