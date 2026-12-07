(() => {
  "use strict";

  const STORAGE_KEY = "nexus_hub_real_profile_v2";
  const VALORANT_AGENTS_API = "https://valorant-api.com/v1/agents?isPlayableCharacter=true";
  const GENSHIN_AVATARS_API = "https://gi.yatta.moe/api/v2/en/avatar";

  const EMPTY_USER_DATA = {
    mode: "empty", // "empty" | "custom" | "demo"
    name: "",
    games: {
      valorant: { id: "", rankLine: "", statsLine: "", hours: 0 },
      genshin: { id: "", statsLine: "", hours: 0, enkaProfile: null },
      wuwa: { id: "", statsLine: "", hours: 0 },
      nte: { id: "", statsLine: "", hours: 0 },
    },
  };

  const DEMO_USER_DATA = {
    mode: "demo",
    name: "DEMO PLAYER",
    games: {
      valorant: { id: "Demo#VAL", rankLine: "Ascendant II · AP", statsLine: "1.24 K/D · 25% HS · 420h", hours: 420 },
      genshin: { id: "800000001", statsLine: "AR 60 · Abyss 12-3 · 610h", hours: 610, enkaProfile: null },
      wuwa: { id: "900000001", statsLine: "UL 70 · ToA 30/30 · 280h", hours: 280 },
      nte: { id: "770000001", statsLine: "Lv 52 · Rank S · 140h", hours: 140 },
    },
  };

  const BASE_GAMES = {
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
        { id: "reyna", name: "Reyna", role: "Duelist", desc: "Forged in the heart of Mexico, dominating single combat with Soul Orbs." },
        { id: "omen", name: "Omen", role: "Controller", desc: "A phantom of a memory, hunting in the shadows and blinding enemies." },
      ],
    },
    genshin: {
      id: "genshin",
      name: "Genshin Impact",
      short: "GEN",
      theme: "genshin",
      accent: "#6fb3ff",
      defaultPlatforms: ["ENKA", "RPG"],
      fallbackHeroName: "Neuvillette",
      roster: [
        { id: "10000087", name: "Neuvillette", role: "Hydro · Catalyst", iconKey: "UI_AvatarIcon_Neuvillette", desc: "Chief Justice of Fontaine, renowned for unassailable impartiality." },
        { id: "10000096", name: "Arlecchino", role: "Pyro · Polearm", iconKey: "UI_AvatarIcon_Arlecchino", desc: "Fourth of the Fatui Harbingers and stern Father of the House of the Hearth." },
        { id: "10000089", name: "Furina", role: "Hydro · Sword", iconKey: "UI_AvatarIcon_Furina", desc: "Flamboyant superstar of the Opera Epiclese in Fontaine." },
        { id: "10000047", name: "Kaedehara Kazuha", role: "Anemo · Sword", iconKey: "UI_AvatarIcon_Kazuha", desc: "A wandering samurai of the once-famed Kaedehara Clan." },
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
        { id: "jinhsi", name: "Jinhsi", role: "Spectro · Broadblade", colorA: "#f6d37b", colorB: "#7d4520", desc: "Magistrate of Jinzhou, Resonator of the Sentinel Jué." },
        { id: "camellya", name: "Camellya", role: "Havoc · Sword", colorA: "#ff6685", colorB: "#54183a", desc: "Bloom Bearer of the Black Shores chasing formidable foes." },
        { id: "changli", name: "Changli", role: "Fusion · Sword", colorA: "#ff8c42", colorB: "#7a1d19", desc: "Counselor to the Jinzhou Magistrate, master of strategic flame." },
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
        { id: "mint", name: "Mint", role: "Gale · Esper", colorA: "#58e8c8", colorB: "#184f5c", desc: "Eibon Antique Shop investigator navigating anomalies across Hethereau." },
        { id: "skia", name: "Skia", role: "Volt · Esper", colorA: "#d870ff", colorB: "#531973", desc: "High-speed anomaly hunter wielding electrified urban blades." },
        { id: "nanally", name: "Nanally", role: "Pyro · Esper", colorA: "#ff6363", colorB: "#7a1a26", desc: "Close-quarters Esper striker specializing in burst containment." },
      ],
    },
  };

  const state = {
    activeGameId: "valorant",
    searchQuery: "",
    showcaseOffset: 0,
    user: loadUserData(),
    assets: {
      valorantAgents: [],
      genshinMap: {},
      genshinList: [],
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

  function parseHoursFromText(text) {
    const m = String(text || "").match(/(\d+(?:\.\d+)?)\s*h/i);
    return m ? Math.round(Number(m[1])) : 0;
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
    setTimeout(() => toast.remove(), 3200);
  }

  function getGreetingPrefix() {
    const h = new Date().getHours();
    if (h < 12) return "Good morning,";
    if (h < 17) return "Good afternoon,";
    return "Good evening,";
  }

  function getGenshinSplashUrl(iconKey) {
    if (!iconKey) return "";
    const gachaKey = iconKey.replace("UI_AvatarIcon_", "UI_Gacha_AvatarImg_");
    return `https://gi.yatta.moe/assets/UI/${gachaKey}.png`;
  }

  function getGenshinIconUrl(iconKey) {
    if (!iconKey) return "";
    return `https://gi.yatta.moe/assets/UI/${iconKey}.png`;
  }

  function getActiveRoster(gameId) {
    if (gameId === "valorant" && state.assets.valorantAgents.length > 0) {
      return state.assets.valorantAgents.map((a) => ({
        id: a.uuid,
        name: a.displayName,
        role: a.role ? a.role.displayName : "Agent",
        desc: a.description || "",
        portrait: a.fullPortrait || a.displayIcon,
        icon: a.displayIcon,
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
            name: meta.name || `Character #${ch.avatarId}`,
            role: `Lv.${ch.level} · C${ch.constellations}`,
            desc: ch.weapon ? `${ch.weapon} · ${ch.artifacts.length} Artifacts` : "Imported from Enka.Network",
            portrait: getGenshinSplashUrl(iconKey),
            icon: getGenshinIconUrl(iconKey),
            badge: `C${ch.constellations}`,
            enkaCharacter: ch,
          };
        });
      }

      if (state.assets.genshinList.length > 0) {
        const featuredIds = ["10000087", "10000096", "10000089", "10000047", "10000078", "10000052"];
        const picked = featuredIds
          .map((id) => state.assets.genshinList.find((c) => String(c.id) === id))
          .filter(Boolean);
        const list = picked.length > 0 ? picked : state.assets.genshinList.slice(0, 8);
        return list.map((c) => ({
          id: String(c.id),
          name: c.name,
          role: `${c.element || "Element"} · ${c.weaponType || "5★"}`,
          desc: "Official character visual loaded from Yatta Genshin database.",
          portrait: getGenshinSplashUrl(c.icon),
          icon: getGenshinIconUrl(c.icon),
          badge: `${c.rank || 5}★`,
        }));
      }
    }

    return BASE_GAMES[gameId].roster.map((r) => ({
      ...r,
      portrait: r.iconKey ? getGenshinSplashUrl(r.iconKey) : "",
      icon: r.iconKey ? getGenshinIconUrl(r.iconKey) : "",
      badge: r.role.split("·")[0].trim().slice(0, 6),
    }));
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
    const hasName = Boolean(state.user.name.trim());
    els.greetingPrefix.textContent = getGreetingPrefix();
    els.playerDisplayName.textContent = hasName ? state.user.name.toUpperCase() : "PLAYER";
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
    const isLinked = Boolean(userGame.id || userGame.statsLine || userGame.rankLine || userGame.enkaProfile);

    els.heroCard.setAttribute("data-theme", game.theme);
    els.heroTitle.textContent = game.name;

    if (state.user.mode === "demo") {
      els.heroBadgeText.textContent = "Demo Preview";
    } else if (isLinked) {
      els.heroBadgeText.textContent = "Account Linked";
    } else {
      els.heroBadgeText.textContent = "Not Linked";
    }

    els.heroPlatform1.textContent = game.defaultPlatforms[0];
    els.heroPlatform2.textContent = game.defaultPlatforms[1];

    if (isLinked) {
      const parts = [
        userGame.id ? `ID: ${userGame.id}` : "",
        userGame.rankLine || "",
        userGame.statsLine || "",
      ].filter(Boolean);
      els.heroSummary.textContent = parts.join(" · ");
      els.heroCtaLabel.textContent = "Edit Stats";
    } else {
      els.heroSummary.textContent =
        `No personal ${game.name} account or stats provided yet. Official character visuals are loaded below — click Add Your Stats to link your real UID or Riot ID.`;
      els.heroCtaLabel.textContent = "Add Your Stats";
    }

    // Honest quick stats (never fake)
    const chips = [];
    chips.push({ label: "ID", value: userGame.id || "--" });
    if (game.id === "valorant") {
      chips.push({ label: "Rank", value: userGame.rankLine || "--" });
      chips.push({ label: "Stats", value: userGame.statsLine || "--" });
    } else if (game.id === "genshin" && userGame.enkaProfile) {
      const ep = userGame.enkaProfile;
      chips.push({ label: "AR", value: ep.level || "--" });
      chips.push({ label: "Abyss", value: ep.abyss || "--" });
      chips.push({ label: "Achievements", value: ep.achievements || "--" });
    } else {
      chips.push({ label: "Details", value: userGame.statsLine || "--" });
      chips.push({ label: "Hours", value: userGame.hours > 0 ? `${userGame.hours}h` : "--" });
    }
    els.heroQuickStats.innerHTML = chips
      .map((c) => `<span class="quick-stat-chip">${c.label}:<strong>${c.value}</strong></span>`)
      .join("");

    // Visual avatar cluster from real roster
    els.heroAvatarCluster.innerHTML = roster
      .slice(0, 3)
      .map((c) =>
        c.icon
          ? `<span class="cluster-dot" title="${c.name}"><img src="${c.icon}" alt="${c.name}"></span>`
          : `<span class="cluster-dot" style="background:${game.accent};color:#1c080b;font-size:0.62rem;font-weight:800;" title="${c.name}">${c.name.slice(0, 2).toUpperCase()}</span>`
      )
      .join("");

    // Hero visual portrait (real portrait from API when available)
    const heroChar = roster.find((c) => c.name.toLowerCase().includes(game.fallbackHeroName.toLowerCase())) || roster[0];
    if (heroChar && heroChar.portrait) {
      els.heroArtwork.innerHTML = `<img class="hero-portrait-img" src="${heroChar.portrait}" alt="${heroChar.name}">`;
      const img = els.heroArtwork.querySelector("img");
      img.addEventListener("error", () => {
        if (heroChar.icon && img.src !== heroChar.icon) {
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

    const isEnkaImported = game.id === "genshin" && Boolean(state.user.games.genshin.enkaProfile);
    els.showcaseHeading.textContent = isEnkaImported
      ? "Your Enka.Network Showcase"
      : `${game.name} Visual Roster`;

    if (filtered.length === 0) {
      els.showcaseStrip.innerHTML = `
        <div class="showcase-card" style="grid-column: 1 / -1; min-height: 140px;">
          <div class="showcase-card-body">
            <h3 class="showcase-card-title">No match found</h3>
            <p class="showcase-card-meta">Try clearing the search input to view all ${game.name} visuals.</p>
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
          ? `<img src="${char.portrait}" alt="${char.name}" loading="lazy">`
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
        if (char && char.icon && img.src !== char.icon) {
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
    const hasAccount = Boolean(userGame.id || userGame.statsLine || userGame.enkaProfile);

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
          <span>${userGame.enkaProfile ? "Imported from Enka JSON" : "User-entered stats"}</span>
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
            <span class="activity-badge">Waiting for your Riot ID / UID</span>
          </div>
        </div>
        <div class="activity-metrics">
          <strong>0 personal stats</strong>
          <span>Click + to enter yours or import Enka JSON</span>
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
        const sub = u.id || u.rankLine || u.statsLine || "Not linked · Visual roster ready";
        const roster = getActiveRoster(g.id);
        const iconUrl = roster[0] && roster[0].icon ? roster[0].icon : "";
        return `
          <button class="game-switch-item ${g.id === state.activeGameId ? "is-active" : ""}" data-select-game="${g.id}" role="option" aria-selected="${g.id === state.activeGameId}">
            <div class="game-switch-thumb" style="background:${g.accent}22;border:1px solid ${g.accent}55;">
              ${iconUrl ? `<img src="${iconUrl}" alt="${g.name}">` : `<strong style="color:${g.accent};font-size:0.75rem;">${g.short}</strong>`}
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

    const topThree = ["valorant", "genshin", "wuwa"];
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
    const initial = (state.user.name || "P").trim().slice(0, 2).toUpperCase();
    els.selfAvatarSlot.innerHTML = `
      <svg viewBox="0 0 64 64" width="100%" height="100%">
        <rect width="64" height="64" rx="32" fill="#e7534d"/>
        <text x="32" y="39" text-anchor="middle" fill="#fff" font-size="22" font-weight="800" font-family="Space Grotesk, sans-serif">${initial}</text>
      </svg>`;

    const anyLinked = Object.values(state.user.games).some((g) => Boolean(g.id || g.statsLine));
    els.selfStatusDot.className = `status-dot ${anyLinked ? "online" : ""}`;

    const roster = getActiveRoster(state.activeGameId).slice(0, 4);
    els.squadFriendsList.innerHTML = roster
      .map((c) =>
        c.icon
          ? `<button class="squad-friend-btn" data-inspect-char="${c.id}" title="Inspect ${c.name}"><img src="${c.icon}" alt="${c.name}"></button>`
          : `<button class="squad-friend-btn" data-inspect-char="${c.id}" title="Inspect ${c.name}" style="background:${BASE_GAMES[state.activeGameId].accent}33;color:#fff;font-size:0.7rem;font-weight:700;">${c.name.slice(0, 2).toUpperCase()}</button>`
      )
      .join("");
  }

  function openInspector(charId = null) {
    const game = BASE_GAMES[state.activeGameId];
    const roster = getActiveRoster(game.id);
    const char = roster.find((c) => c.id === charId) || roster[0];

    els.inspectorEyebrow.textContent = `${game.name.toUpperCase()} · VISUAL ROSTER & BUILD`;
    els.inspectorTitle.textContent = `${char.name} — ${char.role}`;

    const tabsHtml = roster
      .slice(0, 8)
      .map(
        (c) =>
          `<button class="inspector-tab ${c.id === char.id ? "is-active" : ""}" data-modal-char="${c.id}">${c.name}</button>`
      )
      .join("");

    let rightPaneHtml = "";
    if (char.enkaCharacter) {
      const ec = char.enkaCharacter;
      rightPaneHtml = `
        <h3 style="margin:0 0 12px;font-size:0.96rem;">Imported Enka.Network Build</h3>
        <div class="artifact-list">
          <div class="artifact-card">
            <div class="artifact-head"><strong>Weapon</strong><span class="cv-pill">Lv.${ec.weaponLevel || "--"}</span></div>
            <div class="artifact-subs"><span class="sub-chip">${ec.weapon || "Equipped"}</span></div>
          </div>
          ${ec.artifacts
            .map(
              (a) => `
              <div class="artifact-card">
                <div class="artifact-head"><strong>${a.slot}</strong><span class="cv-pill">+${a.level}</span></div>
                <div style="font-size:0.74rem;color:#ff9e96;margin-bottom:6px;font-weight:700;">${a.mainStat}</div>
                <div class="artifact-subs">${a.subs.map((s) => `<span class="sub-chip">${s}</span>`).join("")}</div>
              </div>`
            )
            .join("")}
        </div>
      `;
    } else {
      rightPaneHtml = `
        <h3 style="margin:0 0 10px;font-size:0.96rem;">Abilities &amp; Personal Build</h3>
        ${
          char.abilities && char.abilities.length > 0
            ? `<div class="ability-row">${char.abilities
                .map((ab) => `<span class="ability-pill"><img src="${ab.displayIcon}" alt="">${ab.displayName}</span>`)
                .join("")}</div>`
            : ""
        }
        <div class="info-callout" style="margin-top:14px;">
          ${
            game.id === "genshin"
              ? "No personal Enka.Network JSON imported yet. Open <strong>Add Your Stats</strong> and paste your Enka UID JSON to display your real artifacts, constellations, and stats here."
              : "Showing official character details only — no personal stats are fabricated until you enter your own account details."
          }
        </div>
      `;
    }

    els.inspectorBody.innerHTML = `
      <div class="inspector-tabs">${tabsHtml}</div>
      <div class="enka-grid">
        <div class="enka-hero-box">
          ${char.portrait ? `<img class="inspector-portrait" src="${char.portrait}" alt="${char.name}">` : ""}
          <h3 style="margin:0 0 6px;">${char.name}</h3>
          <p style="margin:0;font-size:0.82rem;color:var(--text-soft);line-height:1.5;">${char.desc || char.role}</p>
        </div>
        <div class="enka-artifacts-box">${rightPaneHtml}</div>
      </div>
    `;

    els.inspectorModal.hidden = false;
  }

  function parseEnkaJson(rawText) {
    const data = JSON.parse(rawText);
    const p = data.playerInfo || {};
    const abyss = p.towerFloorIndex ? `${p.towerFloorIndex}-${p.towerLevelIndex || 1}` : "--";
    const avatars = Array.isArray(data.avatarInfoList) ? data.avatarInfoList : [];
    const equipSlotMap = {
      EQUIP_BRACER: "Flower",
      EQUIP_NECKLACE: "Plume",
      EQUIP_SHOES: "Sands",
      EQUIP_RING: "Goblet",
      EQUIP_DRESS: "Circlet",
    };

    const characters = avatars.map((av) => {
      const level = av.propMap && av.propMap["4001"] ? av.propMap["4001"].val : "?";
      const constellations = Array.isArray(av.talentIdList) ? av.talentIdList.length : 0;
      const eqList = Array.isArray(av.equipList) ? av.equipList : [];
      const weaponEq = eqList.find((e) => e.flat && e.flat.itemType === "ITEM_WEAPON");
      const artifacts = eqList
        .filter((e) => e.flat && e.flat.itemType === "ITEM_RELIQUARY")
        .map((e) => {
          const main = e.flat.reliquaryMainstat || {};
          const subs = (e.flat.reliquarySubstats || []).map((s) => `${s.appendPropId.replace("FIGHT_PROP_", "")}: ${s.statValue}`);
          return {
            slot: equipSlotMap[e.flat.equipType] || "Artifact",
            level: e.reliquary ? Math.max(0, (e.reliquary.level || 1) - 1) : 0,
            mainStat: main.mainPropId ? `${main.mainPropId.replace("FIGHT_PROP_", "")}: ${main.statValue}` : "Main Stat",
            subs,
          };
        });

      return {
        avatarId: av.avatarId,
        level,
        constellations,
        weapon: weaponEq ? `Weapon #${weaponEq.itemId}` : "Equipped",
        weaponLevel: weaponEq && weaponEq.weapon ? weaponEq.weapon.level : "--",
        artifacts,
      };
    });

    return {
      nickname: p.nickname || "",
      level: p.level || "--",
      worldLevel: p.worldLevel || "--",
      abyss,
      achievements: p.finishAchievementNum || "--",
      characters,
    };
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
    renderHeader();
    renderHero();
    renderShowcase();
    renderActivity();
    renderGameSwitcher();
    renderStatisticCard();
    renderSquadRail();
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
      const [valRes, giRes] = await Promise.allSettled([
        fetch(VALORANT_AGENTS_API).then((r) => (r.ok ? r.json() : null)),
        fetch(GENSHIN_AVATARS_API).then((r) => (r.ok ? r.json() : null)),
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

      if (giRes.status === "fulfilled" && giRes.value && giRes.value.data && giRes.value.data.items) {
        const items = giRes.value.data.items;
        state.assets.genshinMap = items;
        state.assets.genshinList = Object.entries(items).map(([id, item]) => ({ id, ...item }));
      }

      renderAll();
    } catch {
      // Fallback visuals remain active if offline
    }
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const selectGameBtn = e.target.closest("[data-select-game],[data-game-shortcut]");
      if (selectGameBtn) {
        const gid = selectGameBtn.getAttribute("data-select-game") || selectGameBtn.getAttribute("data-game-shortcut");
        switchGame(gid);
        return;
      }

      const inspectBtn = e.target.closest("[data-inspect-char],[data-modal-char]");
      if (inspectBtn) {
        const cid = inspectBtn.getAttribute("data-inspect-char") || inspectBtn.getAttribute("data-modal-char");
        openInspector(cid);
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
      }
    });

    els.stripNextBtn.addEventListener("click", () => {
      const len = getActiveRoster(state.activeGameId).length || 1;
      state.showcaseOffset = (state.showcaseOffset + 1) % len;
      renderShowcase();
    });

    els.heroInspectBtn.addEventListener("click", openProfileModal);
    els.seeMoreShowcaseBtn.addEventListener("click", () => openInspector(null));
    els.seeMoreActivityBtn.addEventListener("click", openProfileModal);
    els.statsBreakdownBtn.addEventListener("click", openProfileModal);
    document.getElementById("open-full-stats-btn").addEventListener("click", () => openInspector(null));
    document.getElementById("brand-reset").addEventListener("click", () => switchGame("valorant"));
    document.getElementById("open-uid-modal-btn").addEventListener("click", openProfileModal);
    document.getElementById("edit-profile-trigger").addEventListener("click", openProfileModal);
    document.getElementById("sync-profile-btn").addEventListener("click", openProfileModal);
    document.getElementById("squad-self-btn").addEventListener("click", openProfileModal);
    document.getElementById("squad-add-btn").addEventListener("click", openProfileModal);

    document.getElementById("demo-toggle-btn").addEventListener("click", () => {
      if (state.user.mode === "demo") {
        state.user = structuredClone(EMPTY_USER_DATA);
        showToast("Cleared demo data — back to clean unlinked state");
      } else {
        state.user = structuredClone(DEMO_USER_DATA);
        showToast("Demo data loaded for preview");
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

      if (rawEnka) {
        try {
          enkaProfile = parseEnkaJson(rawEnka);
        } catch {
          showToast("Invalid Enka JSON format. Check your pasted JSON.");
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
            id: els.inputGenshinUid.value.trim(),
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
      showToast(enkaProfile ? "Saved stats + imported Enka.Network showcase!" : "Saved your profile details");
    });

    els.loadDemoBtn.addEventListener("click", () => {
      state.user = structuredClone(DEMO_USER_DATA);
      saveUserData(state.user);
      els.profileModal.hidden = true;
      renderAll();
      showToast("Loaded sample demo preview");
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
      }
    });
  }

  renderAll();
  bindEvents();
  loadExternalVisuals();
})();
