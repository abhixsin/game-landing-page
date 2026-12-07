(() => {
  "use strict";

  const STORAGE_KEY = "nexus_hub_real_profile_v3";
  const PROXY_STORAGE_KEY = "nexus_enka_proxy_prefix_v1";
  const VALORANT_AGENTS_API = "https://valorant-api.com/v1/agents?isPlayableCharacter=true";
  const YATTA_AVATAR_API = "https://gi.yatta.moe/api/v2/en/avatar";
  const YATTA_WEAPON_API = "https://gi.yatta.moe/api/v2/en/weapon";
  const YATTA_RELIC_API = "https://gi.yatta.moe/api/v2/en/reliquary";
  const YATTA_NAMECARD_API = "https://gi.yatta.moe/api/v2/en/namecard";
  const WUWA_PORTRAITS_API = "https://wutheringwaves.fandom.com/api.php?action=query&titles=Jinhsi|Camellya|Changli|Shorekeeper&prop=pageimages&pithumbsize=800&format=json&origin=*";
  const NTE_PORTRAITS_API = "https://neverness-to-everness.fandom.com/api.php?action=query&titles=Mint|Skia|Nanally|Lacrimosa&prop=pageimages&pithumbsize=800&format=json&origin=*";

  const PROP_LABELS = {
    FIGHT_PROP_HP: "HP",
    FIGHT_PROP_HP_PERCENT: "HP%",
    FIGHT_PROP_ATTACK: "ATK",
    FIGHT_PROP_ATTACK_PERCENT: "ATK%",
    FIGHT_PROP_DEFENSE: "DEF",
    FIGHT_PROP_DEFENSE_PERCENT: "DEF%",
    FIGHT_PROP_ELEMENT_MASTERY: "EM",
    FIGHT_PROP_CHARGE_EFFICIENCY: "ER%",
    FIGHT_PROP_CRITICAL: "CRIT Rate",
    FIGHT_PROP_CRITICAL_HURT: "CRIT DMG",
    FIGHT_PROP_HEAL_ADD: "Healing Bonus",
    FIGHT_PROP_PHYSICAL_ADD_HURT: "Physical DMG",
    FIGHT_PROP_FIRE_ADD_HURT: "Pyro DMG",
    FIGHT_PROP_ELEC_ADD_HURT: "Electro DMG",
    FIGHT_PROP_WATER_ADD_HURT: "Hydro DMG",
    FIGHT_PROP_GRASS_ADD_HURT: "Dendro DMG",
    FIGHT_PROP_WIND_ADD_HURT: "Anemo DMG",
    FIGHT_PROP_ROCK_ADD_HURT: "Geo DMG",
    FIGHT_PROP_ICE_ADD_HURT: "Cryo DMG",
  };

  const PERCENT_PROPS = new Set([
    "FIGHT_PROP_HP_PERCENT",
    "FIGHT_PROP_ATTACK_PERCENT",
    "FIGHT_PROP_DEFENSE_PERCENT",
    "FIGHT_PROP_CHARGE_EFFICIENCY",
    "FIGHT_PROP_CRITICAL",
    "FIGHT_PROP_CRITICAL_HURT",
    "FIGHT_PROP_HEAL_ADD",
    "FIGHT_PROP_PHYSICAL_ADD_HURT",
    "FIGHT_PROP_FIRE_ADD_HURT",
    "FIGHT_PROP_ELEC_ADD_HURT",
    "FIGHT_PROP_WATER_ADD_HURT",
    "FIGHT_PROP_GRASS_ADD_HURT",
    "FIGHT_PROP_WIND_ADD_HURT",
    "FIGHT_PROP_ROCK_ADD_HURT",
    "FIGHT_PROP_ICE_ADD_HURT",
  ]);

  const EMPTY_USER_DATA = {
    mode: "empty",
    name: "",
    games: {
      valorant: { id: "", rankLine: "", statsLine: "", hours: 0, customCharacters: [] },
      genshin: { id: "", statsLine: "", hours: 0, enkaProfile: null, customCharacters: [] },
      wuwa: { id: "", statsLine: "", hours: 0, customCharacters: [] },
      nte: { id: "", statsLine: "", hours: 0, customCharacters: [] },
    },
  };

  const DEMO_USER_DATA = {
    mode: "demo",
    name: "DEMO PLAYER",
    games: {
      valorant: { id: "Demo#VAL", rankLine: "Ascendant II · AP", statsLine: "1.24 K/D · 25% HS · 420h", hours: 420, customCharacters: [] },
      genshin: { id: "800000001", statsLine: "AR 60 · Abyss 12-3 · 610h", hours: 610, enkaProfile: null, customCharacters: [] },
      wuwa: { id: "900000001", statsLine: "UL 70 · ToA 30/30 · 280h", hours: 280, customCharacters: [] },
      nte: { id: "770000001", statsLine: "Lv 52 · Rank S · 140h", hours: 140, customCharacters: [] },
    },
  };

  const BASE_GAMES = {
    genshin: {
      id: "genshin",
      name: "Genshin Impact",
      short: "GEN",
      theme: "genshin",
      accent: "#6fb3ff",
      defaultPlatforms: ["ENKA", "TEYVAT"],
      fallbackHeroName: "Neuvillette",
      roster: [
        { id: "10000087", name: "Neuvillette", role: "Hydro · Catalyst", iconKey: "UI_AvatarIcon_Neuvillette", desc: "Chief Justice of Fontaine." },
        { id: "10000096", name: "Arlecchino", role: "Pyro · Polearm", iconKey: "UI_AvatarIcon_Arlecchino", desc: "Fourth of the Fatui Harbingers." },
        { id: "10000089", name: "Furina", role: "Hydro · Sword", iconKey: "UI_AvatarIcon_Furina", desc: "Superstar of the Opera Epiclese." },
      ],
    },
    valorant: {
      id: "valorant",
      name: "Valorant",
      short: "VAL",
      theme: "valorant",
      accent: "#ff6961",
      defaultPlatforms: ["PC", "FPS"],
      fallbackHeroName: "Gekko",
      roster: [
        { id: "gekko", name: "Gekko", role: "Initiator", desc: "Leads a tight-knit crew of calamitous creatures to scatter enemies." },
        { id: "jett", name: "Jett", role: "Duelist", desc: "Agile and evasive fighting style lets her take risks no one else can." },
        { id: "clove", name: "Clove", role: "Controller", desc: "Scottish troublemaker making mischief in both combat and the afterlife." },
      ],
    },
    wuwa: {
      id: "wuwa",
      name: "Wuthering Waves",
      short: "WW",
      theme: "wuwa",
      accent: "#f0b254",
      defaultPlatforms: ["SOL3", "ARPG"],
      fallbackHeroName: "Jinhsi",
      roster: [
        { id: "jinhsi", name: "Jinhsi", role: "Spectro · Broadblade", colorA: "#f6d37b", colorB: "#7d4520", hair: "#f7f3eb", eye: "#ffd972", motif: "dragon", desc: "Magistrate of Jinzhou, Resonator of the Sentinel Jué." },
        { id: "camellya", name: "Camellya", role: "Havoc · Sword", colorA: "#ff6685", colorB: "#54183a", hair: "#f5e9ee", eye: "#ff5c8a", motif: "bloom", desc: "Bloom Bearer of the Black Shores chasing formidable foes." },
        { id: "changli", name: "Changli", role: "Fusion · Sword", colorA: "#ff8c42", colorB: "#7a1d19", hair: "#ffd0b5", eye: "#ff8533", motif: "phoenix", desc: "Counselor to the Jinzhou Magistrate, master of strategic flame." },
        { id: "shorekeeper", name: "Shorekeeper", role: "Spectro · Rectifier", colorA: "#7ad7ff", colorB: "#1c386e", hair: "#e8f6ff", eye: "#7ee8ff", motif: "star", desc: "Guardian of the Black Shores Stellar Matrix." },
      ],
    },
    nte: {
      id: "nte",
      name: "NTE: Neverness",
      short: "NTE",
      theme: "nte",
      accent: "#e96699",
      defaultPlatforms: ["URBAN", "RPG"],
      fallbackHeroName: "Mint",
      roster: [
        { id: "mint", name: "Mint", role: "Gale · Esper", colorA: "#58e8c8", colorB: "#184f5c", hair: "#66f2d5", eye: "#a8fff0", motif: "cyclone", desc: "Eibon Antique Shop investigator in Hethereau." },
        { id: "skia", name: "Skia", role: "Volt · Esper", colorA: "#d870ff", colorB: "#531973", hair: "#1f182e", eye: "#e48aff", motif: "bolt", desc: "High-speed anomaly hunter wielding electrified urban blades." },
        { id: "nanally", name: "Nanally", role: "Pyro · Esper", colorA: "#ff6363", colorB: "#7a1a26", hair: "#ff8599", eye: "#ff5c6c", motif: "ember", desc: "Close-quarters Esper striker specializing in burst containment." },
        { id: "lacrimosa", name: "Lacrimosa", role: "Frost · Esper", colorA: "#80bfff", colorB: "#22255c", hair: "#d9ecff", eye: "#85d6ff", motif: "prism", desc: "Enigmatic midnight Esper navigating Hethereau anomalies." },
      ],
    },
  };

  const state = {
    activeGameId: "genshin",
    searchQuery: "",
    showcaseOffset: 0,
    user: loadUserData(),
    proxyPrefix: loadProxyPrefix(),
    assets: {
      valorantAgents: [],
      genshinMap: {},
      genshinList: [],
      weaponsMap: {},
      relicMap: {},
      namecardMap: {},
      wuwaPortraits: {},
      ntePortraits: {},
    },
  };

  function loadUserData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.games) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return structuredClone(EMPTY_USER_DATA);
  }

  function saveUserData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage errors
    }
  }

  function loadProxyPrefix() {
    try {
      return localStorage.getItem(PROXY_STORAGE_KEY) || "";
    } catch {
      return "";
    }
  }

  function saveProxyPrefix(val) {
    try {
      localStorage.setItem(PROXY_STORAGE_KEY, val);
    } catch {
      // ignore
    }
  }

  function parseHoursFromText(text) {
    const m = String(text || "").match(/(\d+(?:\.\d+)?)\s*h/i);
    return m ? Math.round(Number(m[1])) : 0;
  }

  function detectGenshinServer(uid) {
    const s = String(uid || "").trim();
    if (!s) return "Unknown";
    if (s.startsWith("18") || s.startsWith("8")) return "Asia";
    if (s.startsWith("6")) return "America";
    if (s.startsWith("7")) return "Europe";
    if (s.startsWith("9")) return "TW/HK/MO";
    if (/^[1235]/.test(s)) return "China";
    return "Global";
  }

  const els = {
    appStage: document.getElementById("app-stage"),
    skyCanvas: document.getElementById("genshin-sky-canvas"),
    greetingPrefix: document.getElementById("greeting-prefix"),
    playerDisplayName: document.getElementById("player-display-name"),
    activeUidPill: document.getElementById("active-uid-pill"),
    globalSearch: document.getElementById("global-search"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    heroCard: document.getElementById("hero-card"),
    heroNamecardBg: document.getElementById("hero-namecard-bg"),
    heroDots: document.getElementById("hero-dots"),
    heroBadgeText: document.getElementById("hero-badge-text"),
    heroPlatform1: document.getElementById("hero-platform-1"),
    heroPlatform2: document.getElementById("hero-platform-2"),
    heroTitle: document.getElementById("hero-title"),
    heroSummary: document.getElementById("hero-summary"),
    enkaUidBar: document.getElementById("enka-uid-bar"),
    enkaUidForm: document.getElementById("enka-uid-form"),
    enkaUidInput: document.getElementById("enka-uid-input"),
    enkaFetchBtn: document.getElementById("enka-fetch-btn"),
    enkaCorsAssist: document.getElementById("enka-cors-assist"),
    enkaAssistMsg: document.getElementById("enka-assist-msg"),
    enkaDirectLink: document.getElementById("enka-direct-link"),
    enkaInlinePaste: document.getElementById("enka-inline-paste"),
    gameUidBar: document.getElementById("game-uid-bar"),
    gameUidForm: document.getElementById("game-uid-form"),
    gameUidInput: document.getElementById("game-uid-input"),
    gameStatsInput: document.getElementById("game-stats-input"),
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
    selfStatusDot: document.getElementById("self-status-dot"),
    squadFriendsList: document.getElementById("squad-friends-list"),
    inspectorModal: document.getElementById("inspector-modal"),
    inspectorEyebrow: document.getElementById("inspector-eyebrow"),
    inspectorTitle: document.getElementById("inspector-title"),
    inspectorBody: document.getElementById("inspector-body"),
    closeInspectorBtn: document.getElementById("close-inspector-btn"),
    profileModal: document.getElementById("profile-modal"),
    profileForm: document.getElementById("profile-form"),
    closeProfileBtn: document.getElementById("close-profile-btn"),
    clearAllDataBtn: document.getElementById("clear-all-data-btn"),
    loadDemoBtn: document.getElementById("load-demo-btn"),
    inputPlayerName: document.getElementById("input-player-name"),
    inputValId: document.getElementById("input-val-id"),
    inputValRank: document.getElementById("input-val-rank"),
    inputValStats: document.getElementById("input-val-stats"),
    inputGenshinUid: document.getElementById("input-genshin-uid"),
    inputGenshinStats: document.getElementById("input-genshin-stats"),
    inputWuwaUid: document.getElementById("input-wuwa-uid"),
    inputWuwaStats: document.getElementById("input-wuwa-stats"),
    inputNteUid: document.getElementById("input-nte-uid"),
    inputNteStats: document.getElementById("input-nte-stats"),
    inputEnkaJson: document.getElementById("input-enka-json"),
    characterModal: document.getElementById("character-modal"),
    characterModalEyebrow: document.getElementById("character-modal-eyebrow"),
    characterForm: document.getElementById("character-form"),
    charPresetSelect: document.getElementById("char-preset-select"),
    charNameInput: document.getElementById("char-name-input"),
    charLevelInput: document.getElementById("char-level-input"),
    charSeqInput: document.getElementById("char-seq-input"),
    charWeaponInput: document.getElementById("char-weapon-input"),
    charStatsInput: document.getElementById("char-stats-input"),
    charNotesInput: document.getElementById("char-notes-input"),
    toastStack: document.getElementById("toast-stack"),
  };

  function showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.textContent = message;
    els.toastStack.appendChild(toast);
    if (window.gsap) {
      window.gsap.fromTo(toast, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25 });
    }
    setTimeout(() => toast.remove(), 3400);
  }

  function getGreetingPrefix() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning,";
    if (h < 17) return "Good afternoon,";
    return "Good evening,";
  }

  function getGenshinSplashUrl(iconKey) {
    if (!iconKey) return "";
    return `https://gi.yatta.moe/assets/UI/${iconKey.replace("UI_AvatarIcon_", "UI_Gacha_AvatarImg_")}.png`;
  }

  function getGenshinIconUrl(iconKey) {
    return iconKey ? `https://gi.yatta.moe/assets/UI/${iconKey}.png` : "";
  }

  function getWeaponIconUrl(iconKey) {
    return iconKey ? `https://gi.yatta.moe/assets/UI/${iconKey}.png` : "";
  }

  function getRelicIconUrl(iconKey) {
    return iconKey ? `https://gi.yatta.moe/assets/UI/reliquary/${iconKey}.png` : "";
  }

  function getNamecardUrl(nameCardId) {
    const nc = state.assets.namecardMap[String(nameCardId)];
    if (!nc || !nc.icon) return "";
    const pic = `${nc.icon.replace("UI_NameCardIcon_", "UI_NameCardPic_")}_P`;
    return `https://gi.yatta.moe/assets/UI/namecard/${pic}.png`;
  }

  /* ==================== Per-Game Ambient Animated Background Loops ==================== */
  let skyRafId = null;
  let skyTime = 0;

  function startOrStopGenshinSky() {
    const isGenshin = state.activeGameId === "genshin";
    els.appStage.classList.toggle("is-genshin-sky", isGenshin);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawAmbientSceneFrame(0);
      return;
    }
    if (skyRafId) return;
    const tick = () => {
      skyTime += 0.008;
      drawAmbientSceneFrame(skyTime);
      skyRafId = requestAnimationFrame(tick);
    };
    skyRafId = requestAnimationFrame(tick);
  }

  function drawAmbientSceneFrame(t) {
    const canvas = els.skyCanvas;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (state.activeGameId === "valorant") {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#331015");
      bg.addColorStop(0.55, "#4c171e");
      bg.addColorStop(1, "#20080b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(255, 110, 102, 0.09)";
      ctx.lineWidth = 1;
      const step = 64;
      const offset = (t * 26) % step;
      for (let x = -step; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + offset, 0);
        ctx.lineTo(x + offset, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Tactical Sweeping V-Beams & Radianite Embers
      ctx.save();
      ctx.translate(w * 0.8, h * 0.25);
      ctx.rotate(t * 0.12);
      ctx.strokeStyle = "rgba(255, 120, 110, 0.18)";
      ctx.lineWidth = 2;
      ctx.strokeRect(-140, -140, 280, 280);
      ctx.restore();

      for (let i = 0; i < 24; i++) {
        const px = (i * 157 + Math.sin(t + i) * 20) % w;
        const py = h - ((t * 42 + i * 81) % h);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255, 105, 97, 0.45)" : "rgba(255, 224, 180, 0.32)";
        ctx.beginPath();
        ctx.arc(px, py, 2 + (i % 3), 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    if (state.activeGameId === "wuwa") {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#1c1722");
      bg.addColorStop(0.5, "#3b2820");
      bg.addColorStop(1, "#6b472b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Solaris-3 Tacet Acoustic Wave Rings
      for (let r = 0; r < 5; r++) {
        const radius = 90 + ((t * 48 + r * 95) % 460);
        const alpha = Math.max(0, 0.28 - radius / 1700);
        ctx.strokeStyle = `rgba(246, 211, 123, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(w * 0.78, h * 0.34, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Drifting Golden Waves & Petals
      ctx.strokeStyle = "rgba(255, 215, 130, 0.16)";
      ctx.lineWidth = 2;
      for (let band = 0; band < 3; band++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const y = h * (0.68 + band * 0.08) + Math.sin(x * 0.008 + t * (1.2 + band * 0.4)) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      for (let i = 0; i < 22; i++) {
        const px = (i * 149 + t * 28) % w;
        const py = h * 0.2 + ((i * 67 + Math.sin(t + i) * 40) % (h * 0.7));
        ctx.fillStyle = "rgba(246, 211, 123, 0.45)";
        ctx.beginPath();
        ctx.arc(px, py, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    if (state.activeGameId === "nte") {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#120922");
      bg.addColorStop(0.55, "#261242");
      bg.addColorStop(1, "#3b1745");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Hethereau Midnight Skyline Silhouettes
      ctx.fillStyle = "rgba(10, 5, 22, 0.65)";
      const bCount = 16;
      const bw = w / bCount;
      for (let i = 0; i < bCount; i++) {
        const bh = 90 + ((i * 53) % 150);
        ctx.fillRect(i * bw, h - bh, bw - 3, bh);
        ctx.fillStyle = i % 2 === 0 ? "rgba(88, 232, 200, 0.22)" : "rgba(255, 110, 185, 0.22)";
        ctx.fillRect(i * bw + 8, h - bh + 12, bw * 0.35, 4);
        ctx.fillStyle = "rgba(10, 5, 22, 0.65)";
      }

      // Neon Anomaly Streaks
      for (let i = 0; i < 28; i++) {
        const px = (i * 139 + t * 20) % w;
        const py = (t * 72 + i * 64) % h;
        ctx.strokeStyle = i % 2 === 0 ? "rgba(88, 232, 200, 0.36)" : "rgba(255, 110, 185, 0.36)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px, py + 16);
        ctx.stroke();
      }
      return;
    }

    // Classic Teyvat Dawn-Azure Gradient (Genshin Impact)
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#12264f");
    sky.addColorStop(0.42, "#2f62a3");
    sky.addColorStop(0.76, "#89c0e6");
    sky.addColorStop(1, "#fae2c6");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft Celestia Sun Glow
    const sunX = w * 0.72 + Math.sin(t * 0.2) * 18;
    const sunY = h * 0.28 + Math.cos(t * 0.16) * 8;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, Math.max(w, h) * 0.36);
    sunGrad.addColorStop(0, "rgba(255, 248, 220, 0.85)");
    sunGrad.addColorStop(0.25, "rgba(255, 224, 168, 0.35)");
    sunGrad.addColorStop(1, "rgba(255, 224, 168, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, w, h);

    // Twinkling Upper-Sky Stars
    for (let i = 0; i < 36; i++) {
      const sx = ((i * 197.3) % w);
      const sy = ((i * 89.7) % (h * 0.45));
      const alpha = 0.25 + 0.55 * Math.abs(Math.sin(t * 1.4 + i));
      ctx.fillStyle = `rgba(255, 249, 224, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3 === 0 ? 1.8 : 1.1), 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant Floating Celestia Silhouette & Spire
    const celX = w * 0.22;
    const celY = h * 0.24 + Math.sin(t * 0.7) * 5;
    ctx.save();
    ctx.fillStyle = "rgba(220, 238, 255, 0.22)";
    ctx.beginPath();
    ctx.moveTo(celX - 70, celY);
    ctx.lineTo(celX + 70, celY);
    ctx.lineTo(celX + 35, celY + 32);
    ctx.lineTo(celX - 24, celY + 42);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(celX - 8, celY - 46, 16, 46);
    ctx.fillRect(celX - 30, celY - 24, 10, 24);
    ctx.fillRect(celX + 20, celY - 28, 10, 28);
    ctx.restore();

    // Multi-layered Drifting Volumetric Clouds (seamless horizontal loop)
    const cloudBands = [
      { y: h * 0.62, speed: 18, scale: 1.15, alpha: 0.24 },
      { y: h * 0.73, speed: 28, scale: 1.35, alpha: 0.34 },
      { y: h * 0.85, speed: 40, scale: 1.6, alpha: 0.48 },
    ];
    cloudBands.forEach((band, bIdx) => {
      ctx.fillStyle = `rgba(255, 248, 242, ${band.alpha})`;
      for (let i = -1; i < 6; i++) {
        const span = w + 380;
        const rawX = ((i * 290 + t * band.speed * 10) % span) - 180;
        const cy = band.y + Math.sin(i + bIdx) * 12;
        ctx.beginPath();
        ctx.arc(rawX, cy, 54 * band.scale, 0, Math.PI * 2);
        ctx.arc(rawX + 52 * band.scale, cy - 16 * band.scale, 66 * band.scale, 0, Math.PI * 2);
        ctx.arc(rawX + 114 * band.scale, cy + 4 * band.scale, 48 * band.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Classic Stone Sky-Bridge Pillar Silhouette at Bottom Horizon
    ctx.fillStyle = "rgba(38, 42, 74, 0.26)";
    ctx.fillRect(0, h * 0.88, w, h * 0.12);
    for (let p = 0; p < 5; p++) {
      const px = w * (0.12 + p * 0.2);
      ctx.fillRect(px, h * 0.81, 18, h * 0.19);
    }

    // Golden & Anemo Ascending Dust Particles
    for (let i = 0; i < 24; i++) {
      const px = (i * 131 + Math.sin(t + i) * 30) % w;
      const py = h - ((t * 36 + i * 73) % h);
      const r = 1.6 + (i % 3);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255, 232, 165, 0.55)" : "rgba(155, 235, 255, 0.48)";
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ==================== Enka.Network Complete Public Parser ==================== */
  function formatPropValue(propId, val) {
    if (PERCENT_PROPS.has(propId)) {
      return `${Number(val).toFixed(1)}%`;
    }
    return Math.round(Number(val)).toLocaleString();
  }

  function parseEnkaJson(rawText, fallbackUid = "") {
    const data = typeof rawText === "string" ? JSON.parse(rawText) : rawText;
    const p = data.playerInfo || {};
    const uid = String(data.uid || fallbackUid || p.uid || "").trim();
    const abyss = p.towerFloorIndex
      ? `Floor ${p.towerFloorIndex}-${p.towerLevelIndex || 1}${p.towerStarIndex !== undefined ? ` (${p.towerStarIndex}★)` : ""}`
      : "--";
    const theater = p.theaterActIndex
      ? `Act ${p.theaterActIndex}${p.theaterStarIndex !== undefined ? ` · ${p.theaterStarIndex}★` : ""}`
      : "--";

    const equipSlotMap = {
      EQUIP_BRACER: "Flower of Life",
      EQUIP_NECKLACE: "Plume of Death",
      EQUIP_SHOES: "Sands of Eon",
      EQUIP_RING: "Goblet of Eonothem",
      EQUIP_DRESS: "Circlet of Logos",
    };

    const avatars = Array.isArray(data.avatarInfoList) ? data.avatarInfoList : [];
    const showList = Array.isArray(p.showAvatarInfoList) ? p.showAvatarInfoList : [];

    let characters = [];
    if (avatars.length > 0) {
      characters = avatars.map((av) => {
        const meta = state.assets.genshinMap[String(av.avatarId)] || {};
        const level = av.propMap && av.propMap["4001"] ? Number(av.propMap["4001"].val) : 1;
        const ascension = av.propMap && av.propMap["1002"] ? Number(av.propMap["1002"].val) : 0;
        const friendship = av.fetterInfo ? av.fetterInfo.expLevel : 1;
        const constellations = Array.isArray(av.talentIdList) ? av.talentIdList.length : 0;

        // Talents + C3/C5 extra levels
        const skillLevels = av.skillLevelMap ? Object.entries(av.skillLevelMap) : [];
        const extraMap = av.proudSkillExtraLevelMap || {};
        const talents = skillLevels.map(([, lv], idx) => {
          const extra = Object.values(extraMap)[idx] || 0;
          return `${lv}${extra ? `+${extra}` : ""}`;
        });

        // Fight Props (every key Enka exposes)
        const fp = av.fightPropMap || {};
        const elemCandidates = [
          { label: "Pyro DMG", val: (fp["40"] || 0) * 100 },
          { label: "Electro DMG", val: (fp["41"] || 0) * 100 },
          { label: "Hydro DMG", val: (fp["42"] || 0) * 100 },
          { label: "Dendro DMG", val: (fp["43"] || 0) * 100 },
          { label: "Anemo DMG", val: (fp["44"] || 0) * 100 },
          { label: "Geo DMG", val: (fp["45"] || 0) * 100 },
          { label: "Cryo DMG", val: (fp["46"] || 0) * 100 },
          { label: "Physical DMG", val: (fp["30"] || 0) * 100 },
        ];
        elemCandidates.sort((a, b) => b.val - a.val);
        const topElem = elemCandidates[0];

        const combatStats = [
          { label: "Max HP", value: Math.round(fp["2000"] || 0).toLocaleString() },
          { label: "ATK", value: Math.round(fp["2001"] || 0).toLocaleString() },
          { label: "DEF", value: Math.round(fp["2002"] || 0).toLocaleString() },
          { label: "Elemental Mastery", value: Math.round(fp["28"] || 0).toLocaleString() },
          { label: "CRIT Rate", value: `${((fp["20"] || 0) * 100).toFixed(1)}%` },
          { label: "CRIT DMG", value: `${((fp["22"] || 0) * 100).toFixed(1)}%` },
          { label: "Energy Recharge", value: `${((fp["23"] || 1) * 100).toFixed(1)}%` },
          {
            label: topElem && topElem.val > 0.1 ? topElem.label : "Healing Bonus",
            value:
              topElem && topElem.val > 0.1
                ? `${topElem.val.toFixed(1)}%`
                : `${((fp["26"] || 0) * 100).toFixed(1)}%`,
          },
        ];

        // Weapon & Artifacts
        const eqList = Array.isArray(av.equipList) ? av.equipList : [];
        const weaponEq = eqList.find((e) => e.flat && e.flat.itemType === "ITEM_WEAPON");
        let weaponInfo = null;
        if (weaponEq) {
          const wMeta = state.assets.weaponsMap[String(weaponEq.itemId)] || {};
          const affixRaw = weaponEq.weapon && weaponEq.weapon.affixMap ? Object.values(weaponEq.weapon.affixMap)[0] : 0;
          const wStats = (weaponEq.flat.weaponStats || []).map((ws) => ({
            label: PROP_LABELS[ws.appendPropId] || ws.appendPropId,
            value: formatPropValue(ws.appendPropId, ws.statValue),
          }));
          weaponInfo = {
            name: wMeta.name || `Weapon #${weaponEq.itemId}`,
            icon: getWeaponIconUrl(wMeta.icon || weaponEq.flat.icon),
            stars: weaponEq.flat.rankLevel || 5,
            level: weaponEq.weapon ? weaponEq.weapon.level : 1,
            refinement: Number(affixRaw || 0) + 1,
            stats: wStats,
          };
        }

        let totalCv = 0;
        const setCounts = {};
        const artifacts = eqList
          .filter((e) => e.flat && e.flat.itemType === "ITEM_RELIQUARY")
          .map((e) => {
            const main = e.flat.reliquaryMainstat || {};
            const mainProp = PROP_LABELS[main.mainPropId] || main.mainPropId || "Main";
            const mainVal = main.mainPropId ? formatPropValue(main.mainPropId, main.statValue) : "";
            let pieceCv = 0;
            const subs = (e.flat.reliquarySubstats || []).map((s) => {
              if (s.appendPropId === "FIGHT_PROP_CRITICAL") pieceCv += Number(s.statValue) * 2;
              if (s.appendPropId === "FIGHT_PROP_CRITICAL_HURT") pieceCv += Number(s.statValue);
              const lbl = PROP_LABELS[s.appendPropId] || s.appendPropId.replace("FIGHT_PROP_", "");
              return `${lbl} +${formatPropValue(s.appendPropId, s.statValue)}`;
            });
            totalCv += pieceCv;

            // Match artifact set name by icon prefix e.g. UI_RelicIcon_15031_4 -> 15031
            const iconStr = e.flat.icon || "";
            const setMatch = iconStr.match(/UI_RelicIcon_(\d+)_/);
            const setId = setMatch ? setMatch[1] : "";
            const relicSet = state.assets.relicMap[setId];
            const setName = relicSet ? relicSet.name : "Artifact Set";
            if (setName) setCounts[setName] = (setCounts[setName] || 0) + 1;

            return {
              slot: equipSlotMap[e.flat.equipType] || "Artifact",
              setName,
              icon: getRelicIconUrl(iconStr),
              stars: e.flat.rankLevel || 5,
              level: e.reliquary ? Math.max(0, (e.reliquary.level || 1) - 1) : 0,
              mainStat: `${mainProp} ${mainVal}`,
              cv: pieceCv.toFixed(1),
              subs,
            };
          });

        const activeSets = Object.entries(setCounts)
          .filter(([, count]) => count >= 2)
          .map(([name, count]) => `${count >= 4 ? "4pc" : "2pc"} ${name}`);

        return {
          avatarId: av.avatarId,
          name: meta.name || `Character #${av.avatarId}`,
          element: meta.element || "",
          level,
          ascension,
          friendship,
          constellations,
          talents: talents.join(" / ") || "--",
          totalCv: totalCv.toFixed(1),
          combatStats,
          weaponInfo,
          activeSets,
          artifacts,
        };
      });
    } else if (showList.length > 0) {
      characters = showList.map((s) => {
        const meta = state.assets.genshinMap[String(s.avatarId)] || {};
        return {
          avatarId: s.avatarId,
          name: meta.name || `Character #${s.avatarId}`,
          element: meta.element || "",
          level: s.level || 1,
          constellations: 0,
          talents: "--",
          totalCv: "Hidden",
          combatStats: [],
          weaponInfo: null,
          activeSets: ["Character details hidden in-game"],
          artifacts: [],
        };
      });
    }

    return {
      uid,
      server: detectGenshinServer(uid),
      nickname: p.nickname || "",
      signature: p.signature || "",
      level: p.level || "--",
      worldLevel: p.worldLevel !== undefined ? p.worldLevel : "--",
      nameCardId: p.nameCardId || "",
      profileAvatarId: p.profilePicture ? p.profilePicture.avatarId || "" : "",
      achievements: p.finishAchievementNum !== undefined ? p.finishAchievementNum : "--",
      fetterCount: p.fetterCount !== undefined ? p.fetterCount : "--",
      abyss,
      theater,
      stygian: p.stygianIndex ? `Diff ${p.stygianIndex} (${p.stygianSeconds || "--"}s)` : "",
      buildsHidden: avatars.length === 0 && showList.length > 0,
      characters,
    };
  }

  async function lookupEnkaByUid(uid) {
    const cleanUid = String(uid || "").trim();
    if (!/^\d{9,10}$/.test(cleanUid)) {
      showToast("Enter a valid 9 or 10 digit Genshin UID.");
      return;
    }

    const targetApiUrl = `https://enka.network/api/uid/${cleanUid}/`;
    els.enkaDirectLink.href = targetApiUrl;
    els.enkaFetchBtn.textContent = "Fetching...";
    els.enkaFetchBtn.disabled = true;

    const customProxy = (state.proxyPrefix || "").trim();
    const candidates = [`./api/enka?uid=${cleanUid}`];
    if (customProxy) {
      candidates.push(
        customProxy.includes("uid=")
          ? `${customProxy}${cleanUid}`
          : `${customProxy}${encodeURIComponent(targetApiUrl)}`
      );
    }

    let loaded = false;

    for (const url of candidates) {
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const json = await res.json();
        if (json && json.playerInfo) {
          applyEnkaData(json, cleanUid);
          els.enkaCorsAssist.hidden = true;
          showToast(`Loaded Enka.Network showcase for UID ${cleanUid}`);
          loaded = true;
          break;
        }
      } catch {
        // Try next candidate
      }
    }

    if (!loaded) {
      state.user.games.genshin.id = cleanUid;
      saveUserData(state.user);
      els.enkaCorsAssist.hidden = false;
      els.enkaAssistMsg.textContent = `UID ${cleanUid} (${detectGenshinServer(cleanUid)}) ready — click Open UID Data, copy all, and paste it here to load your full showcase:`;
      renderHeader();
      renderHero();
      showToast("Open UID Data and paste to load your showcase");
    }

    els.enkaFetchBtn.textContent = "Lookup UID";
    els.enkaFetchBtn.disabled = false;
  }

  function applyEnkaData(rawJsonOrText, fallbackUid = "") {
    const parsed = parseEnkaJson(rawJsonOrText, fallbackUid);
    if (!state.user.name && parsed.nickname) {
      state.user.name = parsed.nickname;
    }
    state.user.mode = "custom";
    state.user.games.genshin = {
      ...state.user.games.genshin,
      id: parsed.uid || state.user.games.genshin.id,
      statsLine: `AR ${parsed.level} · Abyss ${parsed.abyss}`,
      enkaProfile: parsed,
    };
    saveUserData(state.user);
    renderAll();
  }

  function makeVectorPortraitDataUri(r) {
    const cA = r.colorA || "#f6d37b";
    const cB = r.colorB || "#331a2e";
    const hair = r.hair || "#f7f3eb";
    const eye = r.eye || cA;
    const motif = r.motif || "star";
    let motifSvg = `<circle cx="240" cy="140" r="88" stroke="${cA}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.55"/>`;
    if (motif === "dragon") {
      motifSvg = `<circle cx="235" cy="138" r="96" stroke="${cA}" stroke-width="3" opacity="0.4"/><path d="M90 250C125 110 260 64 345 108c-46 58-52 126-34 210L90 250Z" fill="${cA}" opacity="0.18"/>`;
    } else if (motif === "bloom") {
      motifSvg = `<circle cx="220" cy="145" r="85" fill="${cA}" opacity="0.18"/><path d="M120 120c45-55 135-55 180 0-45 55-135 55-180 0Z" stroke="${cA}" stroke-width="2.5" opacity="0.55"/>`;
    } else if (motif === "phoenix") {
      motifSvg = `<path d="M60 290C110 150 220 80 350 95c-55 72-80 140-65 235L60 290Z" fill="${cA}" opacity="0.22"/><circle cx="220" cy="130" r="72" stroke="${cA}" stroke-width="2" opacity="0.45"/>`;
    } else if (motif === "cyclone" || motif === "bolt") {
      motifSvg = `<rect x="130" y="55" width="175" height="175" rx="34" transform="rotate(14 218 142)" stroke="${cA}" stroke-width="3" opacity="0.42"/><path d="M100 280L250 90l-18 92 86-18-136 168 22-82-104 30Z" fill="${cA}" opacity="0.16"/>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 460" fill="none">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${cA}" stop-opacity="0.35"/><stop offset="100%" stop-color="${cB}" stop-opacity="0.95"/></linearGradient>
        <linearGradient id="cloak" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cB}"/><stop offset="100%" stop-color="#0d0914"/></linearGradient>
      </defs>
      <rect width="420" height="460" fill="url(#bg)"/>
      ${motifSvg}
      <path d="M108 460l28-174c12-40 44-62 84-62s72 22 84 62l28 174H108Z" fill="url(#cloak)"/>
      <path d="M168 232h104l-16 228h-72l-16-228Z" fill="${cA}" opacity="0.88"/>
      <path d="M148 168c0-54 34-88 72-88s72 34 72 88l18 92c-26-26-54-36-90-36s-64 10-90 36l18-92Z" fill="${hair}"/>
      <ellipse cx="220" cy="156" rx="44" ry="50" fill="#fae2d4"/>
      <path d="M164 148c8-48 40-72 76-66 32 5 52 32 48 76-18-22-42-34-68-30-22 10-38 20-56 20Z" fill="${hair}"/>
      <ellipse cx="202" cy="158" rx="6.5" ry="8" fill="${eye}"/>
      <ellipse cx="238" cy="158" rx="6.5" ry="8" fill="${eye}"/>
      <circle cx="202" cy="156" r="2.5" fill="#fff"/>
      <circle cx="238" cy="156" r="2.5" fill="#fff"/>
      <path d="M210 184c6 5 14 5 20 0" stroke="#9e5a54" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="220" cy="292" r="20" fill="${cA}" stroke="#fff" stroke-width="3"/>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function makeVectorIconDataUri(r) {
    const cA = r.colorA || "#f6d37b";
    const cB = r.colorB || "#331a2e";
    const hair = r.hair || "#f7f3eb";
    const eye = r.eye || cA;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
      <rect width="120" height="120" rx="28" fill="${cB}"/>
      <circle cx="90" cy="26" r="36" fill="${cA}" opacity="0.32"/>
      <path d="M24 120c6-28 22-42 36-42s30 14 36 42H24Z" fill="${cA}" opacity="0.88"/>
      <circle cx="60" cy="52" r="24" fill="#fae2d4"/>
      <path d="M32 52c4-22 16-34 30-32 16 2 26 16 24 36-10-12-20-16-30-14-10 4-16 8-24 10Z" fill="${hair}"/>
      <circle cx="51" cy="53" r="3.5" fill="${eye}"/>
      <circle cx="69" cy="53" r="3.5" fill="${eye}"/>
    </svg>`;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  }

  function getBaseRosterOnly(gameId) {
    if (gameId === "valorant" && state.assets.valorantAgents.length > 0) {
      return state.assets.valorantAgents.map((a) => ({
        id: a.uuid,
        name: a.displayName,
        role: a.role ? a.role.displayName : "Agent",
        desc: a.description || "",
        portrait: a.fullPortrait || a.displayIcon,
        icon: a.displayIcon,
        backgroundArt: a.background || "",
        bgColors: Array.isArray(a.backgroundGradientColors) ? a.backgroundGradientColors : null,
        abilities: (a.abilities || []).filter((ab) => ab.displayName && ab.displayIcon),
        badge: a.role ? a.role.displayName.slice(0, 4).toUpperCase() : "AGT",
      }));
    }

    if (gameId === "genshin") {
      const enka = state.user.games.genshin.enkaProfile;
      if (enka && Array.isArray(enka.characters) && enka.characters.length > 0) {
        return enka.characters.map((ch) => {
          const meta = state.assets.genshinMap[String(ch.avatarId)] || {};
          const iconKey = meta.icon || "";
          return {
            id: String(ch.avatarId),
            name: ch.name || meta.name || `Character #${ch.avatarId}`,
            element: ch.element || meta.element || "",
            role: `Lv.${ch.level} · C${ch.constellations}`,
            desc: ch.weaponInfo
              ? `${ch.weaponInfo.name} R${ch.weaponInfo.refinement} · ${ch.totalCv} CV`
              : ch.activeSets.join(" / "),
            portrait: getGenshinSplashUrl(iconKey),
            icon: getGenshinIconUrl(iconKey),
            badge: `C${ch.constellations}`,
            enkaCharacter: ch,
          };
        });
      }

      if (state.assets.genshinList.length > 0) {
        const featuredIds = ["10000087", "10000096", "10000089", "10000047", "10000078", "10000052"];
        const picked = featuredIds.map((id) => state.assets.genshinList.find((c) => String(c.id) === id)).filter(Boolean);
        const list = picked.length > 0 ? picked : state.assets.genshinList.slice(0, 8);
        return list.map((c) => ({
          id: String(c.id),
          name: c.name,
          element: c.element || "",
          role: `${c.element || "Element"} · ${c.weaponType || "5★"}`,
          desc: "Enter your Genshin UID above to load your real Enka.Network showcase.",
          portrait: getGenshinSplashUrl(c.icon),
          icon: getGenshinIconUrl(c.icon),
          badge: `${c.rank || 5}★`,
        }));
      }
    }

    const portraitMap =
      gameId === "wuwa"
        ? state.assets.wuwaPortraits
        : gameId === "nte"
        ? state.assets.ntePortraits
        : {};

    return BASE_GAMES[gameId].roster.map((r) => {
      const apiPortrait = portraitMap[r.name] || "";
      const fallbackPort = r.iconKey ? getGenshinSplashUrl(r.iconKey) : makeVectorPortraitDataUri(r);
      const fallbackIcon = r.iconKey ? getGenshinIconUrl(r.iconKey) : makeVectorIconDataUri(r);
      return {
        ...r,
        portrait: apiPortrait || fallbackPort,
        icon: apiPortrait || fallbackIcon,
        fallbackPortrait: fallbackPort,
        badge: r.role.split("·")[0].trim(),
      };
    });
  }

  function getActiveRoster(gameId) {
    const base = getBaseRosterOnly(gameId);
    const customList = Array.isArray(state.user.games[gameId]?.customCharacters)
      ? state.user.games[gameId].customCharacters
      : [];
    if (customList.length === 0) return base;

    const customMapped = customList.map((c) => {
      const matched = base.find((b) => b.name.toLowerCase() === c.name.toLowerCase());
      const fallbackPort = matched ? matched.portrait : makeVectorPortraitDataUri({ name: c.name, colorA: BASE_GAMES[gameId].accent, colorB: "#1a1228" });
      return {
        ...(matched || {}),
        id: c.id,
        name: c.name,
        role: c.level || (matched ? matched.role : "Custom Build"),
        desc: [c.weapon, c.stats, c.notes].filter(Boolean).join(" · ") || (matched ? matched.desc : "Added to your showcase"),
        portrait: (matched && matched.portrait) || fallbackPort,
        icon: (matched && matched.icon) || fallbackPort,
        fallbackPortrait: (matched && matched.fallbackPortrait) || fallbackPort,
        badge: c.seq || "YOURS",
        customBuild: c,
      };
    });

    const customNames = new Set(customMapped.map((c) => c.name.toLowerCase()));
    return [...customMapped, ...base.filter((b) => !customNames.has(b.name.toLowerCase()))];
  }

  function svgFallbackArtwork(gameId, name) {
    const g = BASE_GAMES[gameId];
    return `
      <svg viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <circle cx="176" cy="148" r="96" fill="${g.accent}" opacity="0.22"/>
        <circle cx="176" cy="148" r="72" stroke="${g.accent}" stroke-width="2.5" stroke-dasharray="10 8" opacity="0.65"/>
        <path d="M98 310l24-122c8-26 30-42 58-42s50 16 58 42l24 122H98Z" fill="#2c1016"/>
        <circle cx="180" cy="100" r="36" fill="${g.accent}" opacity="0.88"/>
        <text x="180" y="252" text-anchor="middle" fill="#fff5f5" font-family="Space Grotesk, sans-serif" font-size="22" font-weight="700">${name}</text>
      </svg>
    `;
  }

  function renderHeader() {
    const gData = state.user.games[state.activeGameId];
    const enka = state.activeGameId === "genshin" ? gData.enkaProfile : null;
    const displayName = (enka && enka.nickname) || state.user.name;
    els.greetingPrefix.textContent = getGreetingPrefix();
    els.playerDisplayName.textContent = displayName ? displayName.toUpperCase() : "PLAYER";
    els.activeUidPill.textContent = gData.id
      ? gData.id
      : state.user.mode === "demo"
      ? "Demo Mode"
      : "Not Linked";
  }

  function renderHero() {
    const game = BASE_GAMES[state.activeGameId];
    const userGame = state.user.games[game.id];
    const roster = getActiveRoster(game.id);
    const enka = game.id === "genshin" ? userGame.enkaProfile : null;
    const isLinked = Boolean(userGame.id || userGame.statsLine || userGame.rankLine || enka);

    els.heroCard.setAttribute("data-theme", game.theme);
    els.heroTitle.textContent = enka && enka.nickname ? `${enka.nickname} · Genshin` : game.name;

    // Namecard background on Genshin Hero when Enka imported
    const ncUrl = enka && enka.nameCardId ? getNamecardUrl(enka.nameCardId) : "";
    if (game.id === "genshin" && ncUrl) {
      els.heroNamecardBg.style.backgroundImage = `url("${ncUrl}")`;
      els.heroNamecardBg.classList.add("is-visible");
    } else {
      els.heroNamecardBg.style.backgroundImage = "";
      els.heroNamecardBg.classList.remove("is-visible");
    }

    // Show Enka UID lookup bar in Genshin, and inline UID/Stats bar in WuWa, NTE & Valorant
    els.enkaUidBar.hidden = game.id !== "genshin";
    els.enkaUidBar.style.display = game.id === "genshin" ? "flex" : "none";
    els.gameUidBar.hidden = game.id === "genshin";
    els.gameUidBar.style.display = game.id === "genshin" ? "none" : "flex";
    if (game.id === "genshin") {
      if (userGame.id && !els.enkaUidInput.value) els.enkaUidInput.value = userGame.id;
    } else {
      els.enkaCorsAssist.hidden = true;
      els.gameUidInput.value = userGame.id || "";
      els.gameStatsInput.value = game.id === "valorant" ? userGame.rankLine || userGame.statsLine || "" : userGame.statsLine || "";
      if (game.id === "wuwa") {
        els.gameUidInput.placeholder = "Enter WuWa UID (e.g. 901482311)";
        els.gameStatsInput.placeholder = "UL 70 · ToA 30/30 · 280h";
      } else if (game.id === "nte") {
        els.gameUidInput.placeholder = "Enter NTE UID (e.g. 770194520)";
        els.gameStatsInput.placeholder = "Lv 52 · Rank S · 140h";
      } else {
        els.gameUidInput.placeholder = "Enter Riot ID (e.g. Abhi#IND)";
        els.gameStatsInput.placeholder = "Ascendant II · 1.2 K/D · 320h";
      }
    }

    if (enka) {
      els.heroBadgeText.textContent = `Enka · ${enka.server}`;
      els.heroPlatform1.textContent = `AR${enka.level}`;
      els.heroPlatform2.textContent = `WL${enka.worldLevel}`;
      els.heroSummary.textContent = enka.signature ? `"${enka.signature}"` : `UID ${enka.uid} — Public Enka.Network Profile Loaded`;
      els.heroCtaLabel.textContent = "Inspect Builds";
    } else if (state.user.mode === "demo") {
      els.heroBadgeText.textContent = "Demo Preview";
      els.heroPlatform1.textContent = game.defaultPlatforms[0];
      els.heroPlatform2.textContent = game.defaultPlatforms[1];
      els.heroSummary.textContent = [userGame.id && `ID: ${userGame.id}`, userGame.rankLine, userGame.statsLine].filter(Boolean).join(" · ");
      els.heroCtaLabel.textContent = "Edit Stats";
    } else if (isLinked) {
      els.heroBadgeText.textContent = "Account Linked";
      els.heroPlatform1.textContent = game.defaultPlatforms[0];
      els.heroPlatform2.textContent = game.defaultPlatforms[1];
      els.heroSummary.textContent = [userGame.id && `ID: ${userGame.id}`, userGame.rankLine, userGame.statsLine].filter(Boolean).join(" · ");
      els.heroCtaLabel.textContent = "Edit Stats";
    } else {
      els.heroBadgeText.textContent = "Not Linked";
      els.heroPlatform1.textContent = game.defaultPlatforms[0];
      els.heroPlatform2.textContent = game.defaultPlatforms[1];
      els.heroSummary.textContent =
        game.id === "genshin"
          ? "Enter your Genshin UID below to load your public Enka.Network profile, namecard, Spiral Abyss, Imaginarium Theater, weapons & artifacts."
          : `No personal ${game.name} account or stats provided yet. Click Add Your Stats to enter your real profile.`;
      els.heroCtaLabel.textContent = game.id === "genshin" ? "Open JSON Helper" : "Add Your Stats";
    }

    const chips = [];
    if (game.id === "genshin" && enka) {
      chips.push({ label: "UID", value: enka.uid });
      chips.push({ label: "Abyss", value: enka.abyss });
      chips.push({ label: "Theater", value: enka.theater });
      chips.push({ label: "Achievements", value: enka.achievements });
      chips.push({ label: "Max Friendship", value: enka.fetterCount });
      if (enka.stygian) chips.push({ label: "Stygian", value: enka.stygian });
    } else if (game.id === "valorant") {
      chips.push({ label: "ID", value: userGame.id || "--" });
      chips.push({ label: "Rank", value: userGame.rankLine || "--" });
      chips.push({ label: "Stats", value: userGame.statsLine || "--" });
    } else {
      chips.push({ label: "ID", value: userGame.id || "--" });
      chips.push({ label: "Details", value: userGame.statsLine || "--" });
      chips.push({ label: "Hours", value: userGame.hours > 0 ? `${userGame.hours}h` : "--" });
    }

    els.heroQuickStats.innerHTML = chips
      .map((c) => `<span class="quick-stat-chip">${c.label}:<strong>${c.value}</strong></span>`)
      .join("");

    els.heroAvatarCluster.innerHTML = roster
      .slice(0, 3)
      .map((c) =>
        c.icon
          ? `<span class="cluster-dot" title="${c.name}"><img referrerpolicy="no-referrer" src="${c.icon}" alt="${c.name}"></span>`
          : `<span class="cluster-dot" style="background:${game.accent};color:#1c080b;font-size:0.62rem;font-weight:800;" title="${c.name}">${c.name.slice(0, 2).toUpperCase()}</span>`
      )
      .join("");

    const heroChar = roster.find((c) => c.name.toLowerCase().includes(game.fallbackHeroName.toLowerCase())) || roster[0];
    if (heroChar && heroChar.portrait) {
      els.heroArtwork.innerHTML = `<img referrerpolicy="no-referrer" class="hero-portrait-img" src="${heroChar.portrait}" alt="${heroChar.name}">`;
      const img = els.heroArtwork.querySelector("img");
      img.addEventListener("error", () => {
        if (heroChar.fallbackPortrait && img.src !== heroChar.fallbackPortrait) {
          img.src = heroChar.fallbackPortrait;
        } else if (heroChar.icon && img.src !== heroChar.icon) {
          img.src = heroChar.icon;
        } else {
          els.heroArtwork.innerHTML = svgFallbackArtwork(game.id, heroChar.name);
        }
      });
    } else {
      els.heroArtwork.innerHTML = svgFallbackArtwork(game.id, heroChar ? heroChar.name : game.name);
    }

    const keys = Object.keys(BASE_GAMES);
    els.heroDots.innerHTML = keys
      .map(
        (k) =>
          `<button class="hero-dot ${k === state.activeGameId ? "is-active" : ""}" data-select-game="${k}" aria-label="Switch to ${BASE_GAMES[k].name}"></button>`
      )
      .join("");
  }

  function renderShowcase() {
    const game = BASE_GAMES[state.activeGameId];
    const roster = getActiveRoster(game.id);
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = q
      ? roster.filter((c) => c.name.toLowerCase().includes(q) || c.role.toLowerCase().includes(q) || (c.desc || "").toLowerCase().includes(q))
      : roster;

    const enka = game.id === "genshin" ? state.user.games.genshin.enkaProfile : null;
    els.showcaseHeading.textContent = enka
      ? `Enka Showcase (${enka.characters.length} Characters)`
      : `${game.name} Visual Roster`;

    if (filtered.length === 0) {
      els.showcaseStrip.innerHTML = `
        <div class="showcase-card" style="grid-column: 1 / -1; min-height: 140px;">
          <div class="showcase-card-body">
            <h3 class="showcase-card-title">No match found</h3>
            <p class="showcase-card-meta">Clear search to view all ${game.name} cards.</p>
          </div>
        </div>`;
      return;
    }

    const rotated = filtered.map((_, i) => filtered[(i + state.showcaseOffset) % filtered.length]);
    els.showcaseStrip.innerHTML = rotated
      .slice(0, 3)
      .map((char, idx) => {
        const bgGrad = char.colorA
          ? `linear-gradient(135deg, ${char.colorA}, ${char.colorB})`
          : `linear-gradient(135deg, ${game.accent}44, #20090d)`;
        const artMarkup = char.portrait
          ? `<img referrerpolicy="no-referrer" src="${char.portrait}" alt="${char.name}" loading="lazy">`
          : `<div style="width:100%;height:100%;background:${bgGrad};opacity:0.6;"></div>`;
        return `
          <button class="showcase-card ${idx === 0 ? "is-featured-tilt" : ""}" data-inspect-char="${char.id}" title="Inspect ${char.name}">
            <div class="showcase-card-art">${artMarkup}</div>
            <div class="showcase-card-top">
              <span class="showcase-play-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              </span>
              <span class="showcase-tag-pill">${char.badge}</span>
            </div>
            <div class="showcase-card-body">
              <h3 class="showcase-card-title">${char.name}</h3>
              <p class="showcase-card-meta">${char.desc || char.role}</p>
              <div class="showcase-card-stats">
                <span>${char.role}</span>
                <span>Inspect &rarr;</span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    els.showcaseStrip.querySelectorAll(".showcase-card-art img").forEach((img, idx) => {
      const char = rotated[idx];
      img.addEventListener("error", () => {
        if (char && char.fallbackPortrait && img.src !== char.fallbackPortrait) {
          img.src = char.fallbackPortrait;
        } else if (char && char.icon && img.src !== char.icon) {
          img.src = char.icon;
        } else {
          img.style.display = "none";
        }
      });
    });
  }

  function renderActivity() {
    const game = BASE_GAMES[state.activeGameId];
    const userGame = state.user.games[game.id];
    const enka = game.id === "genshin" ? userGame.enkaProfile : null;

    if (enka) {
      const pMeta = state.assets.genshinMap[String(enka.profileAvatarId)];
      const avatarIcon = pMeta ? getGenshinIconUrl(pMeta.icon) : "";
      els.activityCard.innerHTML = `
        <div class="activity-left">
          <div class="activity-thumb">${avatarIcon ? `<img src="${avatarIcon}" alt="${enka.nickname}">` : "ENKA"}</div>
          <div class="activity-info">
            <h3>${enka.nickname || `UID ${enka.uid}`} · AR ${enka.level} (WL ${enka.worldLevel})</h3>
            <span class="activity-badge">Abyss ${enka.abyss} · Theater ${enka.theater} · ${enka.achievements} Achievements</span>
          </div>
        </div>
        <div class="activity-metrics">
          <strong>${enka.characters.length} Showcased</strong>
          <span>${enka.buildsHidden ? "Character builds hidden in-game" : "Full weapons & artifacts loaded"}</span>
        </div>
        <div class="activity-actions">
          <button class="circle-action-coral" id="activity-inspect-enka-btn" title="Open Full Enka Builds">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </button>
          <button class="circle-action-light" id="activity-copy-uid-btn" title="Copy UID">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>
      `;
      return;
    }

    const hasAccount = Boolean(userGame.id || userGame.statsLine);
    if (hasAccount) {
      els.activityCard.innerHTML = `
        <div class="activity-left">
          <div class="activity-thumb">${game.short}</div>
          <div class="activity-info">
            <h3>${userGame.id || game.name}</h3>
            <span class="activity-badge">${userGame.rankLine || userGame.statsLine || "Linked Profile"}</span>
          </div>
        </div>
        <div class="activity-metrics">
          <strong>${userGame.hours > 0 ? `${userGame.hours}h logged` : "Profile saved"}</strong>
          <span>User-entered stats</span>
        </div>
        <div class="activity-actions">
          <button class="circle-action-coral" id="activity-edit-btn" title="Edit Stats">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
          </button>
          <button class="circle-action-light" id="activity-copy-uid-btn" title="Copy ID">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
        </div>
      `;
    } else {
      els.activityCard.innerHTML = `
        <div class="activity-left">
          <div class="activity-thumb">${game.short}</div>
          <div class="activity-info">
            <h3>No ${game.name} account linked yet</h3>
            <span class="activity-badge">${game.id === "genshin" ? "Enter UID above to load Enka showcase" : "Waiting for your Riot ID / UID"}</span>
          </div>
        </div>
        <div class="activity-metrics">
          <strong>0 personal stats</strong>
          <span>No fake info shown</span>
        </div>
        <div class="activity-actions">
          <button class="circle-action-coral" id="activity-edit-btn" title="Link Account">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 5v14M5 12h14"/></svg>
          </button>
        </div>
      `;
    }
  }

  function renderGameSwitcher() {
    els.gameSwitcherList.innerHTML = Object.values(BASE_GAMES)
      .map((g) => {
        const u = state.user.games[g.id];
        const sub =
          g.id === "genshin" && u.enkaProfile
            ? `AR ${u.enkaProfile.level} · ${u.enkaProfile.characters.length} Builds`
            : u.id || u.rankLine || u.statsLine || "Not linked";
        const roster = getActiveRoster(g.id);
        const iconUrl = roster[0] && roster[0].icon ? roster[0].icon : "";
        return `
          <button class="game-switch-item ${g.id === state.activeGameId ? "is-active" : ""}" data-select-game="${g.id}" role="option" aria-selected="${g.id === state.activeGameId}">
            <div class="game-switch-thumb" style="background:${g.accent}22;border:1px solid ${g.accent}55;">
              ${iconUrl ? `<img referrerpolicy="no-referrer" src="${iconUrl}" alt="${g.name}">` : `<strong style="color:${g.accent};font-size:0.75rem;">${g.short}</strong>`}
            </div>
            <div class="game-switch-text">
              <strong>${g.name}</strong>
              <span>${sub}</span>
            </div>
            <span class="game-switch-arrow" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m9 18 6-6-6-6"/></svg>
            </span>
          </button>
        `;
      })
      .join("");
  }

  function renderStatisticCard() {
    const entries = Object.entries(state.user.games);
    const totalHours = entries.reduce((sum, [, g]) => sum + (Number(g.hours) || 0), 0);
    const linkedCount = entries.filter(([, g]) => Boolean(g.id || g.statsLine || g.enkaProfile)).length;

    els.totalHoursValue.textContent = `${totalHours.toLocaleString()}h`;
    els.blobSubLabel.textContent = linkedCount > 0 ? `${linkedCount} Linked` : "No accounts linked";

    const topThree = ["genshin", "valorant", "wuwa"];
    els.miniGameHours.innerHTML = topThree
      .map((id) => {
        const g = BASE_GAMES[id];
        const hrs = state.user.games[id].hours || 0;
        return `
          <button class="mini-hour-pill" data-select-game="${id}" title="Switch to ${g.name}">
            <span class="mini-hour-badge" style="background:${g.accent}; color:#1c080b;">${g.short}</span>
            <span>${hrs > 0 ? `${hrs}h` : "--"}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderSquadRail() {
    const enka = state.user.games.genshin.enkaProfile;
    const pMeta = enka && enka.profileAvatarId ? state.assets.genshinMap[String(enka.profileAvatarId)] : null;
    if (pMeta && pMeta.icon) {
      els.selfAvatarSlot.innerHTML = `<img src="${getGenshinIconUrl(pMeta.icon)}" alt="${enka.nickname}" style="width:100%;height:100%;object-fit:cover;">`;
    } else {
      const initial = (state.user.name || "P").trim().slice(0, 2).toUpperCase();
      els.selfAvatarSlot.innerHTML = `
        <svg viewBox="0 0 64 64" width="100%" height="100%">
          <rect width="64" height="64" rx="32" fill="#e7534d"/>
          <text x="32" y="39" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" font-family="Space Grotesk, sans-serif">${initial}</text>
        </svg>`;
    }

    const anyLinked = Object.values(state.user.games).some((g) => Boolean(g.id || g.statsLine || g.enkaProfile));
    els.selfStatusDot.className = `status-dot ${anyLinked ? "online" : ""}`;

    const roster = getActiveRoster(state.activeGameId).slice(0, 4);
    els.squadFriendsList.innerHTML = roster
      .map((c) =>
        c.icon
          ? `<button class="squad-friend-btn" data-inspect-char="${c.id}" title="Inspect ${c.name}"><img referrerpolicy="no-referrer" src="${c.icon}" alt="${c.name}"></button>`
          : `<button class="squad-friend-btn" data-inspect-char="${c.id}" title="Inspect ${c.name}" style="background:${BASE_GAMES[state.activeGameId].accent}33;color:#fff;font-size:0.7rem;font-weight:700;">${c.name.slice(0, 2).toUpperCase()}</button>`
      )
      .join("");
  }

  function getCharacterTheme(char, gameId) {
    if (char && char.bgColors && char.bgColors.length >= 2) {
      const hex = (c) => `#${String(c).replace("#", "").slice(0, 6)}`;
      const c1 = hex(char.bgColors[0]);
      const c2 = hex(char.bgColors[char.bgColors.length - 1]);
      return {
        bg1: c1,
        bg2: "#130b14",
        accent: hex(char.bgColors[1] || char.bgColors[0]),
        glow: `${c1}66`,
        watermark: char.backgroundArt || "",
      };
    }

    const elemMap = {
      Water: { bg1: "#143769", bg2: "#0a1730", accent: "#4fc3ff", glow: "rgba(79, 195, 255, 0.36)" },
      Hydro: { bg1: "#143769", bg2: "#0a1730", accent: "#4fc3ff", glow: "rgba(79, 195, 255, 0.36)" },
      Fire: { bg1: "#5e1820", bg2: "#1e090e", accent: "#ff7256", glow: "rgba(255, 114, 86, 0.36)" },
      Pyro: { bg1: "#5e1820", bg2: "#1e090e", accent: "#ff7256", glow: "rgba(255, 114, 86, 0.36)" },
      Wind: { bg1: "#13473e", bg2: "#091c1a", accent: "#5cf0c5", glow: "rgba(92, 240, 197, 0.34)" },
      Anemo: { bg1: "#13473e", bg2: "#091c1a", accent: "#5cf0c5", glow: "rgba(92, 240, 197, 0.34)" },
      Electric: { bg1: "#381a63", bg2: "#140929", accent: "#c77dff", glow: "rgba(199, 125, 255, 0.36)" },
      Electro: { bg1: "#381a63", bg2: "#140929", accent: "#c77dff", glow: "rgba(199, 125, 255, 0.36)" },
      Rock: { bg1: "#523a14", bg2: "#1b1307", accent: "#f6cf65", glow: "rgba(246, 207, 101, 0.34)" },
      Geo: { bg1: "#523a14", bg2: "#1b1307", accent: "#f6cf65", glow: "rgba(246, 207, 101, 0.34)" },
      Ice: { bg1: "#1b4466", bg2: "#0a1b2b", accent: "#9be5ff", glow: "rgba(155, 229, 255, 0.34)" },
      Cryo: { bg1: "#1b4466", bg2: "#0a1b2b", accent: "#9be5ff", glow: "rgba(155, 229, 255, 0.34)" },
      Grass: { bg1: "#1c4a26", bg2: "#091c0e", accent: "#7be667", glow: "rgba(123, 230, 103, 0.34)" },
      Dendro: { bg1: "#1c4a26", bg2: "#091c0e", accent: "#7be667", glow: "rgba(123, 230, 103, 0.34)" },
    };

    const elKey = char && (char.element || (char.role || "").split("·")[0].trim());
    if (elKey && elemMap[elKey]) {
      return { ...elemMap[elKey], watermark: "" };
    }

    if (char && char.colorA) {
      return {
        bg1: char.colorB || "#22182c",
        bg2: "#100c18",
        accent: char.colorA,
        glow: `${char.colorA}55`,
        watermark: "",
      };
    }

    const g = BASE_GAMES[gameId];
    return { bg1: "#251833", bg2: "#110c19", accent: g.accent, glow: `${g.accent}44`, watermark: "" };
  }

  function openInspector(charId = null) {
    const game = BASE_GAMES[state.activeGameId];
    const roster = getActiveRoster(game.id);
    const char = roster.find((c) => c.id === charId) || roster[0];
    const theme = getCharacterTheme(char, game.id);

    const panel = els.inspectorModal.querySelector(".inspector-panel");
    panel.style.setProperty("--char-bg-1", theme.bg1);
    panel.style.setProperty("--char-bg-2", theme.bg2);
    panel.style.setProperty("--char-accent", theme.accent);
    panel.style.setProperty("--char-glow", theme.glow);

    els.inspectorEyebrow.textContent = `${game.name.toUpperCase()} · CHARACTER THEME & BUILD`;
    els.inspectorTitle.textContent = `${char.name} — ${char.role}`;

    const tabsHtml = roster
      .slice(0, 12)
      .map((c) => `<button class="inspector-tab ${c.id === char.id ? "is-active" : ""}" data-modal-char="${c.id}">${c.name}</button>`)
      .join("");

    let leftDetails = "";
    let rightPaneHtml = "";

    if (char.enkaCharacter) {
      const ec = char.enkaCharacter;
      leftDetails = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <span class="cv-pill">Friendship ${ec.friendship || "--"}</span>
          <span class="cv-pill">Talents ${ec.talents}</span>
          <span class="cv-pill">Total ${ec.totalCv} CV</span>
        </div>
        <div class="enka-stat-grid">
          ${ec.combatStats.map((st) => `<div class="enka-stat-item"><span>${st.label}</span><strong>${st.value}</strong></div>`).join("")}
        </div>
      `;

      const w = ec.weaponInfo;
      rightPaneHtml = `
        ${
          w
            ? `<div class="enka-weapon-row">
                ${w.icon ? `<img class="enka-item-icon" src="${w.icon}" alt="${w.name}">` : ""}
                <div style="flex:1;min-width:0;">
                  <strong style="display:block;font-size:0.9rem;">${w.name}</strong>
                  <span style="font-size:0.74rem;color:var(--text-soft);">Lv.${w.level} · R${w.refinement} · ${w.stars}★</span>
                  <div class="artifact-subs" style="margin-top:5px;">
                    ${w.stats.map((ws) => `<span class="sub-chip">${ws.label} ${ws.value}</span>`).join("")}
                  </div>
                </div>
              </div>`
            : ""
        }
        ${
          ec.activeSets.length > 0
            ? `<div class="enka-set-pills">${ec.activeSets.map((s) => `<span class="enka-set-pill">${s}</span>`).join("")}</div>`
            : ""
        }
        <div class="artifact-list">
          ${ec.artifacts
            .map(
              (a) => `
              <div class="artifact-card" style="display:flex;gap:12px;align-items:flex-start;">
                ${a.icon ? `<img class="enka-item-icon" src="${a.icon}" alt="${a.slot}">` : ""}
                <div style="flex:1;min-width:0;">
                  <div class="artifact-head">
                    <strong>${a.slot} (+${a.level})</strong>
                    <span class="cv-pill">${a.cv} CV</span>
                  </div>
                  <div style="font-size:0.74rem;color:#ff9e96;margin-bottom:5px;font-weight:700;">${a.mainStat} · ${a.setName}</div>
                  <div class="artifact-subs">${a.subs.map((s) => `<span class="sub-chip">${s}</span>`).join("")}</div>
                </div>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else if (char.customBuild) {
      const cb = char.customBuild;
      rightPaneHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
          <h3 style="margin:0;font-size:1rem;">Your Added Build</h3>
          <button class="btn-secondary" data-delete-custom-char="${cb.id}" style="padding:5px 12px;font-size:0.74rem;">Remove</button>
        </div>
        <div class="artifact-list">
          <div class="artifact-card">
            <div class="artifact-head"><strong>Weapon / Loadout</strong><span class="cv-pill">${cb.seq || "Custom"}</span></div>
            <div style="font-size:0.84rem;color:var(--cream-pill);font-weight:700;">${cb.weapon || "Not specified"}</div>
          </div>
          <div class="artifact-card">
            <div class="artifact-head"><strong>Combat Stats</strong><span class="cv-pill">${cb.level || "Lv.--"}</span></div>
            <div style="font-size:0.82rem;color:var(--text-soft);">${cb.stats || "No stats entered"}</div>
          </div>
          <div class="artifact-card">
            <div class="artifact-head"><strong>Echoes / Set / Notes</strong></div>
            <div style="font-size:0.82rem;color:var(--text-soft);">${cb.notes || "No notes added"}</div>
          </div>
        </div>
      `;
    } else {
      rightPaneHtml = `
        <h3 style="margin:0 0 10px;font-size:0.96rem;">Abilities &amp; Personal Build</h3>
        ${
          char.abilities && char.abilities.length > 0
            ? `<div class="ability-row">${char.abilities.map((ab) => `<span class="ability-pill"><img referrerpolicy="no-referrer" src="${ab.displayIcon}" alt="">${ab.displayName}</span>`).join("")}</div>`
            : ""
        }
        <div class="info-callout" style="margin-top:14px;">
          ${
            game.id === "genshin"
              ? "Enter your Genshin UID in the hero bar to load your real Enka.Network character builds, artifacts, weapons &amp; Crit Value."
              : "Click <strong>+ Add Character</strong> in the showcase header to save your own build, stats, weapon &amp; echoes for this character."
          }
        </div>
      `;
    }

    els.inspectorBody.innerHTML = `
      <div class="inspector-tabs">${tabsHtml}</div>
      <div class="enka-grid">
        <div class="enka-hero-box">
          ${theme.watermark ? `<div class="char-stage-bg-mark" style="background-image:url('${theme.watermark}')"></div>` : ""}
          ${char.portrait ? `<img referrerpolicy="no-referrer" class="inspector-portrait" src="${char.portrait}" alt="${char.name}">` : ""}
          <div style="position:relative;z-index:1;">
            <h3 style="margin:0 0 6px;font-size:1.3rem;">${char.name}</h3>
            <p style="margin:0;font-size:0.84rem;color:var(--text-soft);line-height:1.5;">${char.desc || char.role}</p>
            ${leftDetails}
          </div>
        </div>
        <div class="enka-artifacts-box">${rightPaneHtml}</div>
      </div>
    `;

    els.inspectorModal.hidden = false;
    const inspImg = els.inspectorBody.querySelector(".inspector-portrait");
    if (inspImg) {
      inspImg.addEventListener("error", () => {
        if (char.fallbackPortrait && inspImg.src !== char.fallbackPortrait) {
          inspImg.src = char.fallbackPortrait;
        } else if (char.icon && inspImg.src !== char.icon) {
          inspImg.src = char.icon;
        }
      });
    }
    if (window.gsap) {
      window.gsap.fromTo(".inspector-portrait", { scale: 0.92, y: 14, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.38, ease: "power2.out" });
    }
  }

  function openProfileModal() {
    els.inputPlayerName.value = state.user.name;
    els.inputValId.value = state.user.games.valorant.id;
    els.inputValRank.value = state.user.games.valorant.rankLine;
    els.inputValStats.value = state.user.games.valorant.statsLine;
    els.inputGenshinUid.value = state.user.games.genshin.id;
    els.inputGenshinStats.value = state.user.games.genshin.statsLine;
    els.inputWuwaUid.value = state.user.games.wuwa.id;
    els.inputWuwaStats.value = state.user.games.wuwa.statsLine;
    els.inputNteUid.value = state.user.games.nte.id;
    els.inputNteStats.value = state.user.games.nte.statsLine;
    els.inputEnkaJson.value = "";
    els.profileModal.hidden = false;
  }

  function renderAll() {
    document.body.setAttribute("data-theme", state.activeGameId);
    const shell = document.getElementById("dashboard-shell");
    if (shell) shell.setAttribute("data-theme", state.activeGameId);
    renderHeader();
    renderHero();
    renderShowcase();
    renderActivity();
    renderGameSwitcher();
    renderStatisticCard();
    renderSquadRail();
    startOrStopGenshinSky();
    document.querySelectorAll("[data-game-shortcut]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-game-shortcut") === state.activeGameId);
    });
  }

  function switchGame(gameId) {
    if (!BASE_GAMES[gameId]) return;
    state.activeGameId = gameId;
    state.showcaseOffset = 0;
    renderAll();
    if (window.gsap) {
      window.gsap.fromTo("#hero-artwork", { x: 20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.36, ease: "power2.out" });
      window.gsap.fromTo(".showcase-card", { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.05, duration: 0.28 });
    }
  }

  async function loadExternalVisuals() {
    try {
      const [valRes, giAvRes, giWpRes, giRelRes, giNcRes, wwRes, nteRes] = await Promise.allSettled([
        fetch(VALORANT_AGENTS_API).then((r) => (r.ok ? r.json() : null)),
        fetch(YATTA_AVATAR_API).then((r) => (r.ok ? r.json() : null)),
        fetch(YATTA_WEAPON_API).then((r) => (r.ok ? r.json() : null)),
        fetch(YATTA_RELIC_API).then((r) => (r.ok ? r.json() : null)),
        fetch(YATTA_NAMECARD_API).then((r) => (r.ok ? r.json() : null)),
        fetch(WUWA_PORTRAITS_API).then((r) => (r.ok ? r.json() : null)),
        fetch(NTE_PORTRAITS_API).then((r) => (r.ok ? r.json() : null)),
      ]);

      if (valRes.status === "fulfilled" && valRes.value && Array.isArray(valRes.value.data)) {
        const order = ["Gekko", "Jett", "Clove", "Reyna", "Omen", "Sova", "Iso"];
        const agents = valRes.value.data.filter((a) => a.fullPortrait);
        agents.sort((a, b) => {
          const ia = order.indexOf(a.displayName);
          const ib = order.indexOf(b.displayName);
          if (ia !== -1 && ib !== -1) return ia - ib;
          if (ia !== -1) return -1;
          if (ib !== -1) return 1;
          return a.displayName.localeCompare(b.displayName);
        });
        state.assets.valorantAgents = agents;
      }

      if (giAvRes.status === "fulfilled" && giAvRes.value?.data?.items) {
        state.assets.genshinMap = giAvRes.value.data.items;
        state.assets.genshinList = Object.entries(giAvRes.value.data.items).map(([id, item]) => ({ id, ...item }));
      }
      if (giWpRes.status === "fulfilled" && giWpRes.value?.data?.items) {
        state.assets.weaponsMap = giWpRes.value.data.items;
      }
      if (giRelRes.status === "fulfilled" && giRelRes.value?.data?.items) {
        state.assets.relicMap = giRelRes.value.data.items;
      }
      if (giNcRes.status === "fulfilled" && giNcRes.value?.data?.items) {
        state.assets.namecardMap = giNcRes.value.data.items;
      }

      const extractFandomPortraits = (res) => {
        const map = {};
        if (res.status === "fulfilled" && res.value?.query?.pages) {
          Object.values(res.value.query.pages).forEach((pg) => {
            if (pg.title && pg.thumbnail?.source) {
              map[pg.title] = pg.thumbnail.source;
            }
          });
        }
        return map;
      };
      state.assets.wuwaPortraits = extractFandomPortraits(wwRes);
      state.assets.ntePortraits = extractFandomPortraits(nteRes);

      // Preload WuWa and NTE portraits in background so switching tabs is instant
      [...Object.values(state.assets.wuwaPortraits), ...Object.values(state.assets.ntePortraits)].forEach((src) => {
        const pre = new Image();
        pre.referrerPolicy = "no-referrer";
        pre.src = src;
      });

      renderAll();
    } catch {
      // Fallback visuals remain active if offline
    }
  }

  function bindEvents() {
    window.addEventListener("resize", () => {
      drawAmbientSceneFrame(skyTime);
    });

    document.addEventListener("click", (e) => {
      const selectGameBtn = e.target.closest("[data-select-game],[data-game-shortcut]");
      if (selectGameBtn) {
        switchGame(selectGameBtn.getAttribute("data-select-game") || selectGameBtn.getAttribute("data-game-shortcut"));
        return;
      }

      const inspectBtn = e.target.closest("[data-inspect-char],[data-modal-char]");
      if (inspectBtn) {
        openInspector(inspectBtn.getAttribute("data-inspect-char") || inspectBtn.getAttribute("data-modal-char"));
        return;
      }

      if (e.target.closest("#activity-inspect-enka-btn")) {
        openInspector(null);
        return;
      }

      if (e.target.closest("#activity-edit-btn")) {
        openProfileModal();
        return;
      }

      if (e.target.closest("#activity-copy-uid-btn")) {
        const uid = state.user.games[state.activeGameId].id;
        if (uid && navigator.clipboard) navigator.clipboard.writeText(uid).catch(() => {});
        showToast(uid ? `Copied ID: ${uid}` : "No ID saved yet");
        return;
      }

      const delBtn = e.target.closest("[data-delete-custom-char]");
      if (delBtn) {
        const cid = delBtn.getAttribute("data-delete-custom-char");
        const g = state.user.games[state.activeGameId];
        if (g && Array.isArray(g.customCharacters)) {
          g.customCharacters = g.customCharacters.filter((c) => c.id !== cid);
          saveUserData(state.user);
          els.inspectorModal.hidden = true;
          renderAll();
          showToast("Removed character from your showcase");
        }
      }
    });

    els.gameUidForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const gid = state.activeGameId;
      const uidVal = els.gameUidInput.value.trim();
      const statsVal = els.gameStatsInput.value.trim();
      const gObj = state.user.games[gid];
      gObj.id = uidVal;
      if (gid === "valorant") {
        gObj.rankLine = statsVal;
        gObj.statsLine = statsVal;
      } else {
        gObj.statsLine = statsVal;
      }
      gObj.hours = parseHoursFromText(statsVal);
      state.user.mode = "custom";
      saveUserData(state.user);
      renderAll();
      showToast(`Saved ${BASE_GAMES[gid].name} UID${uidVal ? `: ${uidVal}` : ""}`);
    });

    const openCharacterModal = () => {
      const game = BASE_GAMES[state.activeGameId];
      const base = getBaseRosterOnly(game.id);
      els.characterModalEyebrow.textContent = `${game.name.toUpperCase()} · ADD TO SHOWCASE`;
      els.charPresetSelect.innerHTML =
        `<option value="">-- Custom Character --</option>` +
        base.map((c) => `<option value="${c.name}">${c.name} (${c.role})</option>`).join("");
      els.charNameInput.value = base[0] ? base[0].name : "";
      els.charPresetSelect.value = base[0] ? base[0].name : "";
      els.charLevelInput.value = base[0] ? base[0].role : "Lv.90";
      els.charSeqInput.value = game.id === "wuwa" ? "S0" : game.id === "nte" ? "E0" : game.id === "genshin" ? "C0" : "Main";
      els.charWeaponInput.value = "";
      els.charStatsInput.value = "";
      els.charNotesInput.value = "";
      els.characterModal.hidden = false;
    };

    els.charPresetSelect.addEventListener("change", () => {
      const name = els.charPresetSelect.value;
      if (!name) return;
      const base = getBaseRosterOnly(state.activeGameId);
      const found = base.find((c) => c.name === name);
      if (found) {
        els.charNameInput.value = found.name;
        els.charLevelInput.value = found.role;
      }
    });

    document.getElementById("add-character-btn").addEventListener("click", openCharacterModal);
    document.getElementById("close-character-btn").addEventListener("click", () => (els.characterModal.hidden = true));
    document.getElementById("cancel-character-btn").addEventListener("click", () => (els.characterModal.hidden = true));
    els.characterModal.addEventListener("click", (e) => {
      if (e.target === els.characterModal) els.characterModal.hidden = true;
    });

    els.characterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = els.charNameInput.value.trim();
      if (!name) return;
      const gid = state.activeGameId;
      if (!Array.isArray(state.user.games[gid].customCharacters)) {
        state.user.games[gid].customCharacters = [];
      }
      state.user.games[gid].customCharacters.unshift({
        id: `custom-${Date.now()}`,
        name,
        level: els.charLevelInput.value.trim(),
        seq: els.charSeqInput.value.trim() || "YOURS",
        weapon: els.charWeaponInput.value.trim(),
        stats: els.charStatsInput.value.trim(),
        notes: els.charNotesInput.value.trim(),
      });
      state.user.mode = "custom";
      saveUserData(state.user);
      els.characterModal.hidden = true;
      renderAll();
      showToast(`Added ${name} to your ${BASE_GAMES[gid].name} showcase!`);
    });

    els.enkaUidForm.addEventListener("submit", (e) => {
      e.preventDefault();
      lookupEnkaByUid(els.enkaUidInput.value);
    });

    els.enkaInlinePaste.addEventListener("input", () => {
      const raw = els.enkaInlinePaste.value.trim();
      if (!raw.startsWith("{")) return;
      try {
        applyEnkaData(raw, els.enkaUidInput.value.trim());
        els.enkaInlinePaste.value = "";
        els.enkaCorsAssist.hidden = true;
        showToast("Loaded full Enka.Network showcase!");
      } catch {
        // Wait until valid JSON finishes pasting
      }
    });

    els.stripNextBtn.addEventListener("click", () => {
      const len = getActiveRoster(state.activeGameId).length || 1;
      state.showcaseOffset = (state.showcaseOffset + 1) % len;
      renderShowcase();
    });

    els.heroInspectBtn.addEventListener("click", () => {
      if (state.activeGameId === "genshin") {
        if (state.user.games.genshin.enkaProfile) {
          openInspector(null);
        } else {
          const uid = els.enkaUidInput.value.trim() || state.user.games.genshin.id;
          if (uid) {
            lookupEnkaByUid(uid);
          } else {
            els.enkaUidInput.focus();
            showToast("Enter your Genshin UID first");
          }
        }
        return;
      }
      openProfileModal();
    });

    els.seeMoreShowcaseBtn.addEventListener("click", () => openInspector(null));
    els.seeMoreActivityBtn.addEventListener("click", openProfileModal);
    els.statsBreakdownBtn.addEventListener("click", openProfileModal);
    document.getElementById("open-full-stats-btn").addEventListener("click", () => openInspector(null));
    document.getElementById("brand-reset").addEventListener("click", () => switchGame("genshin"));
    document.getElementById("open-uid-modal-btn").addEventListener("click", openProfileModal);
    document.getElementById("edit-profile-trigger").addEventListener("click", openProfileModal);
    document.getElementById("sync-profile-btn").addEventListener("click", openProfileModal);
    document.getElementById("squad-self-btn").addEventListener("click", openProfileModal);
    document.getElementById("squad-add-btn").addEventListener("click", openProfileModal);

    document.getElementById("demo-toggle-btn").addEventListener("click", () => {
      if (state.user.mode === "demo") {
        state.user = structuredClone(EMPTY_USER_DATA);
        showToast("Cleared demo data");
      } else {
        state.user = structuredClone(DEMO_USER_DATA);
        showToast("Loaded demo preview");
      }
      saveUserData(state.user);
      renderAll();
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

    els.profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let enkaProfile = state.user.games.genshin.enkaProfile;
      const rawEnka = els.inputEnkaJson.value.trim();
      const genshinUid = els.inputGenshinUid.value.trim();

      if (rawEnka) {
        try {
          enkaProfile = parseEnkaJson(rawEnka, genshinUid);
        } catch {
          showToast("Invalid Enka JSON format.");
          return;
        }
      }

      const genshinStats = els.inputGenshinStats.value.trim();
      const valStats = els.inputValStats.value.trim();
      const wuwaStats = els.inputWuwaStats.value.trim();
      const nteStats = els.inputNteStats.value.trim();

      state.user = {
        mode: "custom",
        name: els.inputPlayerName.value.trim() || (enkaProfile && enkaProfile.nickname) || "",
        games: {
          valorant: {
            id: els.inputValId.value.trim(),
            rankLine: els.inputValRank.value.trim(),
            statsLine: valStats,
            hours: parseHoursFromText(valStats),
          },
          genshin: {
            id: genshinUid || (enkaProfile && enkaProfile.uid) || "",
            statsLine: enkaProfile
              ? `AR ${enkaProfile.level} · Abyss ${enkaProfile.abyss}${genshinStats ? ` · ${genshinStats}` : ""}`
              : genshinStats,
            hours: parseHoursFromText(genshinStats),
            enkaProfile,
          },
          wuwa: {
            id: els.inputWuwaUid.value.trim(),
            statsLine: wuwaStats,
            hours: parseHoursFromText(wuwaStats),
          },
          nte: {
            id: els.inputNteUid.value.trim(),
            statsLine: nteStats,
            hours: parseHoursFromText(nteStats),
          },
        },
      };

      saveUserData(state.user);
      els.profileModal.hidden = true;
      renderAll();
      showToast(enkaProfile ? "Saved + Enka.Network showcase loaded!" : "Profile updated");
    });

    els.loadDemoBtn.addEventListener("click", () => {
      state.user = structuredClone(DEMO_USER_DATA);
      saveUserData(state.user);
      els.profileModal.hidden = true;
      renderAll();
      showToast("Demo data loaded");
    });

    els.clearAllDataBtn.addEventListener("click", () => {
      state.user = structuredClone(EMPTY_USER_DATA);
      saveUserData(state.user);
      els.profileModal.hidden = true;
      renderAll();
      showToast("Cleared personal data");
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
        els.characterModal.hidden = true;
      }
    });
  }

  renderAll();
  bindEvents();
  loadExternalVisuals();
})();
