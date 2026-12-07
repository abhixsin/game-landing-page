(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const canAnimate = hasGSAP && !prefersReducedMotion;

  if (canAnimate) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  /* ========================================================================
     1. Navbar Scroll State, Mobile Drawer & Scroll Progress Fallback
     ======================================================================== */
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress-bar');
  const navToggle = document.getElementById('nav-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));

  function updateScrollProgressFallback() {
    if (!progressBar) return;
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
  }

  function updateNavbarState() {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 24);
    if (!canAnimate) {
      updateScrollProgressFallback();
    }
  }

  window.addEventListener('scroll', updateNavbarState, { passive: true });
  updateNavbarState();

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Active nav link highlight using IntersectionObserver
  const observedSections = ['world', 'classes', 'combat', 'specs']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const targetHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === targetHref);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    observedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ========================================================================
     2. Live Closed Beta Countdown
     ======================================================================== */
  const countdownEl = document.getElementById('countdown-timer');
  if (countdownEl) {
    let remainingSeconds = 14 * 86400 + 8 * 3600 + 42 * 60 + 19;
    const pad = (n) => String(n).padStart(2, '0');

    const renderCountdown = () => {
      const d = Math.floor(remainingSeconds / 86400);
      const h = Math.floor((remainingSeconds % 86400) / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = remainingSeconds % 60;
      countdownEl.textContent = `${pad(d)}D : ${pad(h)}H : ${pad(m)}M : ${pad(s)}S`;
      if (remainingSeconds > 0) remainingSeconds -= 1;
    };

    renderCountdown();
    window.setInterval(renderCountdown, 1000);
  }

  /* ========================================================================
     3. Hero Canvas Starfield & Aether Embers
     ======================================================================== */
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas && heroCanvas.getContext) {
    const ctx = heroCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let stars = [];
    let embers = [];

    function initParticles() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = heroCanvas.clientWidth || window.innerWidth;
      height = heroCanvas.clientHeight || window.innerHeight;
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(130, Math.floor((width * height) / 9500));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.82,
        r: Math.random() * 1.5 + 0.4,
        alpha: Math.random() * 0.7 + 0.25,
        phase: Math.random() * Math.PI * 2,
      }));

      const emberColors = ['#38f9ff', '#a855f7', '#ffb84d'];
      embers = Array.from({ length: 28 }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.8,
        vy: -(Math.random() * 0.45 + 0.18),
        vx: (Math.random() - 0.5) * 0.25,
        color: emberColors[idx % emberColors.length],
        alpha: Math.random() * 0.55 + 0.2,
      }));
    }

    function drawHeroFrame(time) {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        const twinkle = prefersReducedMotion ? 1 : 0.65 + 0.35 * Math.sin(time * 0.0018 + s.phase);
        ctx.fillStyle = `rgba(220, 238, 255, ${(s.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = 0; i < embers.length; i += 1) {
        const e = embers[i];
        if (!prefersReducedMotion) {
          e.y += e.vy;
          e.x += e.vx;
          if (e.y < -10) {
            e.y = height + 10;
            e.x = Math.random() * width;
          }
        }
        ctx.globalAlpha = e.alpha;
        ctx.fillStyle = e.color;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(drawHeroFrame);
      }
    }

    initParticles();
    window.addEventListener('resize', () => {
      initParticles();
      if (prefersReducedMotion) drawHeroFrame(0);
    });

    if (prefersReducedMotion) {
      drawHeroFrame(0);
    } else {
      window.requestAnimationFrame(drawHeroFrame);
    }
  }

  /* ========================================================================
     4. GSAP Entrance, ScrollTrigger Parallax & Reveal Animations
     ======================================================================== */
  const heroSection = document.getElementById('hero');
  const parallaxLayers = Array.from(document.querySelectorAll('.parallax-layer'));

  if (canAnimate) {
    const gsap = window.gsap;

    // Scroll progress bar
    if (progressBar) {
      gsap.to(progressBar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.25,
        },
      });
    }

    // Hero entrance timeline
    gsap.from('.hero-anim', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.11,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    // Floating shards subtle oscillation
    gsap.to('.float-shard', {
      y: -12,
      duration: 2.8,
      stagger: 0.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // ScrollTrigger vertical parallax on hero layers
    if (heroSection && parallaxLayers.length) {
      parallaxLayers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.speed || '0.2');
        gsap.to(layer, {
          yPercent: speed * 26,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }

    // Section & card ScrollTrigger reveals
    document.querySelectorAll('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 30,
        opacity: 0,
        duration: 0.72,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });
  }

  // Mouse-move depth parallax on hero (fine pointers + motion allowed)
  if (heroSection && parallaxLayers.length && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    const layerTargets = parallaxLayers.map((layer) => {
      const depth = parseFloat(layer.dataset.depth || '0.1');
      if (canAnimate) {
        return {
          depth,
          xTo: window.gsap.quickTo(layer, 'x', { duration: 0.6, ease: 'power2.out' }),
          yTo: window.gsap.quickTo(layer, 'y', { duration: 0.6, ease: 'power2.out' }),
        };
      }
      return { layer, depth };
    });

    heroSection.addEventListener('pointermove', (event) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      layerTargets.forEach((item) => {
        const moveX = -nx * 55 * item.depth;
        const moveY = -ny * 35 * item.depth;
        if (item.xTo && item.yTo) {
          item.xTo(moveX);
          item.yTo(moveY);
        } else if (item.layer) {
          item.layer.style.transform = `translate3d(${moveX.toFixed(1)}px, ${moveY.toFixed(1)}px, 0)`;
        }
      });
    });
  }

  /* ========================================================================
     5. World & Interactive Biome Selector
     ======================================================================== */
  const BIOMES = {
    caelum: {
      title: 'Caelum Spire',
      threat: 'EXTREME // IV',
      density: 'Aether Density: 94%',
      faction: 'Faction: Skyward Syndicate',
      desc: 'Suspended above raging ion storms, Caelum Spire houses the shattered orbital elevators of the Old Concord. Lightning arcs between floating cathedrals where rogue Wardens guard ancient Starcore relays.',
      landmarks: ['Arc-Cathedral Zenith', 'Shattered Tether Bridge', 'Stormcore Observatory'],
      skyTop: '#0e1b3d',
      skyBot: '#070b18',
      accent: '#38f9ff',
      backRidge: '#122146',
      frontRidge: '#080d1d',
      monolith: '#111d3a',
    },
    vespera: {
      title: 'Vespera Hollow',
      threat: 'HIGH // III',
      density: 'Aether Density: 88%',
      faction: 'Faction: Umbral Mycelium',
      desc: 'A subterranean basin choked with bioluminescent mega-flora and warped gravity wells. Spores pulse with dormant neural echoes, twisting both sensor lock-ons and ancient defense constructs.',
      landmarks: ['Luminous Root Vault', 'Whispering Spore Chasm', 'Abyssal Sanctuary'],
      skyTop: '#24103e',
      skyBot: '#090616',
      accent: '#c084fc',
      backRidge: '#2d154f',
      frontRidge: '#120824',
      monolith: '#1c0f38',
    },
    pyre: {
      title: 'Pyre Basin',
      threat: 'CRITICAL // V',
      density: 'Aether Density: 97%',
      faction: 'Faction: Crucible Remnants',
      desc: 'Fractured magma fissures illuminate the colossal hulks of fallen Dreadnoughts. Superheated Aether vents fuel autonomous forge-titans still hammering orbital armor in the ash.',
      landmarks: ['Titan Graveyard', 'Caldera Foundry Nine', 'Solaris Conduit'],
      skyTop: '#361710',
      skyBot: '#0f0708',
      accent: '#ffb84d',
      backRidge: '#421d14',
      frontRidge: '#170a09',
      monolith: '#2b120e',
    },
    nyx: {
      title: 'Nyx Archive',
      threat: 'CLASSIFIED // IV',
      density: 'Aether Density: 91%',
      faction: 'Faction: Chronos Sentinel',
      desc: 'Locked inside an eternal cryo-eclipse, the Nyx Archive preserves Precursor memory monoliths beneath translucent ice plains where time occasionally fractures backward.',
      landmarks: ['Glacial Memory Vault', 'Zero-Point Horizon', 'Sub-Zero Obelisk'],
      skyTop: '#0b2538',
      skyBot: '#050b14',
      accent: '#7dd3fc',
      backRidge: '#103148',
      frontRidge: '#07131f',
      monolith: '#0c2235',
    },
  };

  const biomeTabs = Array.from(document.querySelectorAll('.biome-tab'));
  const biomeShowcase = document.getElementById('biome-showcase');

  function selectBiome(key) {
    const data = BIOMES[key];
    if (!data) return;

    biomeTabs.forEach((btn) => {
      const active = btn.dataset.biome === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.getElementById('biome-title').textContent = data.title;
    document.getElementById('biome-threat').textContent = data.threat;
    document.getElementById('biome-density').textContent = data.density;
    document.getElementById('biome-faction').textContent = data.faction;
    document.getElementById('biome-desc').textContent = data.desc;

    const landmarksList = document.getElementById('biome-landmarks-list');
    landmarksList.innerHTML = '';
    data.landmarks.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      landmarksList.appendChild(li);
    });

    // Update SVG palette
    const skyStops = document.querySelectorAll('#biomeSkyGrad stop');
    if (skyStops.length >= 2) {
      skyStops[0].setAttribute('stop-color', data.skyTop);
      skyStops[1].setAttribute('stop-color', data.skyBot);
    }
    const orbStops = document.querySelectorAll('#biomeOrbGrad stop');
    if (orbStops.length >= 2) {
      orbStops[0].setAttribute('stop-color', data.accent);
      orbStops[1].setAttribute('stop-color', data.accent);
    }
    document.getElementById('biome-sun').setAttribute('fill', data.accent);
    document.getElementById('biome-back-ridge').setAttribute('fill', data.backRidge);
    document.getElementById('biome-front-ridge').setAttribute('fill', data.frontRidge);
    const mono = document.getElementById('biome-monolith');
    mono.setAttribute('fill', data.monolith);
    mono.setAttribute('stroke', data.accent);
    document.getElementById('biome-beam').setAttribute('stroke', data.accent);

    if (canAnimate && biomeShowcase) {
      window.gsap.fromTo(
        biomeShowcase,
        { opacity: 0.72, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }
  }

  biomeTabs.forEach((tab) => {
    tab.addEventListener('click', () => selectBiome(tab.dataset.biome));
  });

  /* ========================================================================
     6. Playable Vanguards / Classes Showcase
     ======================================================================== */
  const CLASSES = {
    riftblade: {
      name: 'Valen // Riftblade',
      role: 'MELEE // BLINK ASSASSIN',
      bio: 'Equipped with twin phase-katana emitters, Valen folds short-range spacetime to sever enemy armor before their sensors register impact.',
      stats: { power: 92, agility: 96, tech: 74, defense: 58 },
      glyph: `
        <path d="M85,175 L175,85 M145,75 L185,75 L185,115 M75,145 L75,185 L115,185" stroke="#38f9ff" stroke-width="5" stroke-linecap="round" fill="none" />
        <circle cx="130" cy="130" r="14" fill="#ffb84d" />
      `,
      abilities: [
        { key: 'Q', title: 'Phase Dash', meta: 'CD: 6s // 20 Aether', desc: 'Blink 14 meters through solid terrain, leaving an ionized wake that slows targets and primes your next strike for guaranteed critical damage.' },
        { key: 'E', title: 'Rift Cross', meta: 'CD: 10s // 35 Aether', desc: 'Unleash crossing plasma arcs that strip energy shields and pull staggered foes toward Valen for an aerial combo.' },
        { key: 'R', title: 'Eclipse Severance', meta: 'ULTIMATE // 100 Aether', desc: 'Freeze a localized zone for 2.5 seconds while delivering seven simultaneous dimensional slashes.' },
      ],
    },
    weaver: {
      name: 'Lyra // Astral Weaver',
      role: 'CONTROL // AETHER TECHNOMANCER',
      bio: 'Channeling orbital resonance through a Starcore staff, Lyra bends gravity fields and detonates cascading elemental singularities across the battlefield.',
      stats: { power: 88, agility: 72, tech: 98, defense: 62 },
      glyph: `
        <circle cx="130" cy="130" r="48" fill="none" stroke="#c084fc" stroke-width="3.5" />
        <polygon points="130,68 175,168 85,168" fill="none" stroke="#38f9ff" stroke-width="3.5" />
        <circle cx="130" cy="130" r="12" fill="#ffb84d" />
      `,
      abilities: [
        { key: 'Q', title: 'Gravity Well', meta: 'CD: 9s // 25 Aether', desc: 'Deploy an imploding singularity that suspends enemies mid-air and primes them for Resonance Detonation.' },
        { key: 'E', title: 'Astral Conduit', meta: 'CD: 12s // 30 Aether', desc: 'Tether a harmonic beam between allies and foes, restoring squad shields while arcing lightning to nearby targets.' },
        { key: 'R', title: 'Supernova Choir', meta: 'ULTIMATE // 100 Aether', desc: 'Call down three orbital Starcore lances that vaporize armor plates and leave a supercharged Aether field.' },
      ],
    },
    bastion: {
      name: 'Kael // Iron Bastion',
      role: 'TANK // GRAVITIC JUGGERNAUT',
      bio: 'Encased in forged Titan plating, Kael anchors the frontline with a deployable kinetic barrier and a shoulder-mounted rail mortar.',
      stats: { power: 86, agility: 52, tech: 78, defense: 98 },
      glyph: `
        <path d="M130,65 L188,92 V142 C188,178 158,200 130,210 C102,200 72,178 72,142 V92 Z" fill="rgba(56,249,255,0.12)" stroke="#38f9ff" stroke-width="4" />
        <line x1="130" y1="88" x2="130" y2="188" stroke="#ffb84d" stroke-width="4" />
        <line x1="96" y1="130" x2="164" y2="130" stroke="#ffb84d" stroke-width="4" />
      `,
      abilities: [
        { key: 'Q', title: 'Aegis Wall', meta: 'CD: 8s // 20 Aether', desc: 'Project a directional hard-light shield that absorbs incoming fire and converts 40% into railgun charge.' },
        { key: 'E', title: 'Seismic Slam', meta: 'CD: 11s // 30 Aether', desc: 'Rocket-boost forward and crush the ground, launching shockwaves that interrupt boss channels.' },
        { key: 'R', title: 'Citadel Protocol', meta: 'ULTIMATE // 100 Aether', desc: 'Overcharge exo-plating for 8 seconds—becoming immune to stagger while firing rapid siege mortars.' },
      ],
    },
    ranger: {
      name: 'Nyx-7 // Chrono Ranger',
      role: 'RECON // PHASE MARKSMAN',
      bio: 'A precision synthetic sharpshooter wielding a rail-accelerated phase rifle and autonomous holo-drones that tag weak points through cover.',
      stats: { power: 94, agility: 89, tech: 90, defense: 54 },
      glyph: `
        <circle cx="130" cy="130" r="52" fill="none" stroke="#38f9ff" stroke-width="3" />
        <line x1="130" y1="60" x2="130" y2="200" stroke="#38f9ff" stroke-width="2.5" />
        <line x1="60" y1="130" x2="200" y2="130" stroke="#38f9ff" stroke-width="2.5" />
        <circle cx="130" cy="130" r="10" fill="#ffb84d" />
      `,
      abilities: [
        { key: 'Q', title: 'Holo-Decoy', meta: 'CD: 7s // 15 Aether', desc: 'Eject backward in stealth while leaving an armed decoy that taunts enemies and explodes on destruction.' },
        { key: 'E', title: 'Hunter Drone', meta: 'CD: 11s // 25 Aether', desc: 'Launch an autonomous scan drone that reveals weak spots and boosts squad critical multiplier by 25%.' },
        { key: 'R', title: 'Rail Horizon', meta: 'ULTIMATE // 100 Aether', desc: 'Lock onto up to four targets and fire a hypersonic rail beam that pierces shields and terrain.' },
      ],
    },
  };

  let activeClassKey = 'riftblade';
  let activeAbilityIdx = 0;

  const charButtons = Array.from(document.querySelectorAll('.char-btn'));
  const abilityTabsContainer = document.getElementById('ability-tabs');

  function renderAbilityPreview() {
    const currentClass = CLASSES[activeClassKey];
    const ability = currentClass.abilities[activeAbilityIdx] || currentClass.abilities[0];

    document.getElementById('ability-title').textContent = ability.title;
    document.getElementById('ability-meta').textContent = ability.meta;
    document.getElementById('ability-desc').textContent = ability.desc;

    Array.from(abilityTabsContainer.querySelectorAll('.ability-pill')).forEach((pill, idx) => {
      const isSelected = idx === activeAbilityIdx;
      pill.classList.toggle('active', isSelected);
      pill.setAttribute('aria-selected', String(isSelected));
    });
  }

  function updateStatBar(statName, value) {
    const valEl = document.getElementById(`stat-val-${statName}`);
    const barEl = document.getElementById(`stat-bar-${statName}`);
    if (valEl) valEl.textContent = String(value);
    if (!barEl) return;

    if (canAnimate) {
      window.gsap.to(barEl, {
        width: `${value}%`,
        duration: 0.55,
        ease: 'power2.out',
      });
    } else {
      barEl.style.width = `${value}%`;
    }
  }

  function selectClass(key) {
    const data = CLASSES[key];
    if (!data) return;

    activeClassKey = key;
    activeAbilityIdx = 0;

    charButtons.forEach((btn) => {
      const active = btn.dataset.class === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    document.getElementById('char-name').textContent = data.name;
    document.getElementById('char-role').textContent = data.role;
    document.getElementById('char-bio').textContent = data.bio;
    document.getElementById('char-weapon-glyph').innerHTML = data.glyph;

    updateStatBar('power', data.stats.power);
    updateStatBar('agility', data.stats.agility);
    updateStatBar('tech', data.stats.tech);
    updateStatBar('defense', data.stats.defense);

    // Rebuild ability pills for the selected class
    abilityTabsContainer.innerHTML = '';
    data.abilities.forEach((ab, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `ability-pill${idx === 0 ? ' active' : ''}`;
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(idx === 0));
      btn.dataset.ability = String(idx);

      const kbd = document.createElement('kbd');
      kbd.textContent = ab.key;
      const span = document.createElement('span');
      span.textContent = ab.title;

      btn.appendChild(kbd);
      btn.appendChild(span);
      btn.addEventListener('click', () => {
        activeAbilityIdx = idx;
        renderAbilityPreview();
      });
      abilityTabsContainer.appendChild(btn);
    });

    renderAbilityPreview();

    if (canAnimate) {
      window.gsap.fromTo(
        '#char-emblem-svg',
        { scale: 0.9, opacity: 0.5 },
        { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
      );
    }
  }

  charButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectClass(btn.dataset.class));
  });

  // Bind initial ability pills on first load
  Array.from(abilityTabsContainer.querySelectorAll('.ability-pill')).forEach((pill, idx) => {
    pill.addEventListener('click', () => {
      activeAbilityIdx = idx;
      renderAbilityPreview();
    });
  });

  /* ========================================================================
     7. System Requirements Tabs
     ======================================================================== */
  const SPECS = {
    minimum: {
      os: 'Windows 10 64-bit (v21H2+)',
      cpu: 'Intel Core i5-10600K / AMD Ryzen 5 3600',
      gpu: 'NVIDIA RTX 2060 / Radeon RX 5700 XT (6GB)',
      ram: '16 GB Dual-Channel DDR4',
      storage: '75 GB SSD Required',
      target: '1080p @ 60 FPS (Medium Preset)',
    },
    recommended: {
      os: 'Windows 11 64-bit',
      cpu: 'Intel Core i7-13700K / AMD Ryzen 7 7800X3D',
      gpu: 'NVIDIA RTX 4070 / Radeon RX 7800 XT (12GB+)',
      ram: '32 GB Dual-Channel DDR5',
      storage: '75 GB NVMe Gen4 SSD',
      target: '1440p / 4K @ 120 FPS (Ultra + Ray Tracing)',
    },
  };

  const specTabs = Array.from(document.querySelectorAll('.spec-tab'));
  specTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tier = tab.dataset.spec;
      const spec = SPECS[tier];
      if (!spec) return;

      specTabs.forEach((btn) => {
        const active = btn.dataset.spec === tier;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      document.getElementById('spec-os').textContent = spec.os;
      document.getElementById('spec-cpu').textContent = spec.cpu;
      document.getElementById('spec-gpu').textContent = spec.gpu;
      document.getElementById('spec-ram').textContent = spec.ram;
      document.getElementById('spec-storage').textContent = spec.storage;
      document.getElementById('spec-target').textContent = spec.target;
    });
  });

  /* ========================================================================
     8. Watch Reveal Trailer Modal & Interactive Storyboard Canvas
     ======================================================================== */
  const trailerModal = document.getElementById('trailer-modal');
  const openTrailerBtn = document.getElementById('open-trailer-btn');
  const closeTrailerBtn = document.getElementById('close-trailer-btn');
  const trailerPlayToggle = document.getElementById('trailer-play-toggle');
  const trailerCanvas = document.getElementById('trailer-canvas');
  const chapterButtons = Array.from(document.querySelectorAll('.chapter-btn'));

  const TRAILER_SCENES = [
    {
      badge: 'SCENE 01 // THE SUNDERING',
      caption: 'Orbit fractures above Orion Prime as the Central Monolith ignites for the first time in three centuries.',
      bgTop: '#0b1838',
      accent: '#38f9ff',
      secondary: '#a855f7',
    },
    {
      badge: 'SCENE 02 // MONOLITH AWAKENING',
      caption: 'Ancient Starcore conduits surge across Caelum Spire, summoning automated Titan Wardens from the abyss.',
      bgTop: '#1f103d',
      accent: '#c084fc',
      secondary: '#38f9ff',
    },
    {
      badge: 'SCENE 03 // KINETIC COMBAT',
      caption: 'Valen and Lyra chain Phase Dashes and Gravity Wells to shatter a Colossus shield core mid-air.',
      bgTop: '#331412',
      accent: '#ffb84d',
      secondary: '#ff5c7c',
    },
    {
      badge: 'SCENE 04 // ECHOES OF ORION',
      caption: 'Drop pods ignite across four shattered worlds. Closed Beta deployment begins soon.',
      bgTop: '#0b2538',
      accent: '#38f9ff',
      secondary: '#ffb84d',
    },
  ];

  let trailerPlaying = true;
  let trailerSceneIdx = 0;
  let trailerRafId = 0;
  let trailerStartMs = 0;

  function setTrailerScene(index) {
    trailerSceneIdx = index % TRAILER_SCENES.length;
    const scene = TRAILER_SCENES[trailerSceneIdx];
    document.getElementById('trailer-chapter-badge').textContent = scene.badge;
    document.getElementById('trailer-caption').textContent = scene.caption;
    chapterButtons.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === trailerSceneIdx);
    });
  }

  function renderTrailerCanvas(now) {
    if (!trailerCanvas || !trailerCanvas.getContext || trailerModal.hidden) return;
    const ctx = trailerCanvas.getContext('2d');
    const w = trailerCanvas.width;
    const h = trailerCanvas.height;
    const scene = TRAILER_SCENES[trailerSceneIdx];

    if (!trailerStartMs) trailerStartMs = now;
    const elapsed = (now - trailerStartMs) * 0.001;

    if (trailerPlaying && !prefersReducedMotion && elapsed > 6.5) {
      trailerStartMs = now;
      setTrailerScene((trailerSceneIdx + 1) % TRAILER_SCENES.length);
    }

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, scene.bgTop);
    grad.addColorStop(1, '#040610');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Animated orbital rings
    const pulse = prefersReducedMotion ? 1 : 0.92 + 0.08 * Math.sin(now * 0.003);
    ctx.save();
    ctx.translate(w * 0.5, h * 0.44);
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.55;
    ctx.beginPath();
    ctx.ellipse(0, 0, 175 * pulse, 44 * pulse, -0.22, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = scene.secondary;
    ctx.beginPath();
    ctx.ellipse(0, 0, 120 * pulse, 120 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Central Monolith Silhouette + Energy Beam
    ctx.fillStyle = scene.accent;
    ctx.globalAlpha = 0.22;
    ctx.fillRect(w * 0.5 - 10, 0, 20, h * 0.85);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#090e22';
    ctx.strokeStyle = scene.accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.5, 85);
    ctx.lineTo(w * 0.5 + 36, 165);
    ctx.lineTo(w * 0.5 + 24, 345);
    ctx.lineTo(w * 0.5 - 24, 345);
    ctx.lineTo(w * 0.5 - 36, 165);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Foreground horizon ridge
    ctx.fillStyle = '#040610';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, 340);
    ctx.lineTo(180, 295);
    ctx.lineTo(340, 335);
    ctx.lineTo(520, 290);
    ctx.lineTo(700, 332);
    ctx.lineTo(w, 300);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Sweeping scanline / energy sparks
    if (!prefersReducedMotion) {
      for (let i = 0; i < 14; i += 1) {
        const px = ((i * 97 + now * 0.09) % (w + 40)) - 20;
        const py = 110 + Math.sin(now * 0.002 + i) * 75;
        ctx.fillStyle = i % 2 === 0 ? scene.accent : scene.secondary;
        ctx.globalAlpha = 0.7;
        ctx.fillRect(px, py, 16, 2);
      }
      ctx.globalAlpha = 1;
    }

    if (trailerPlaying && !prefersReducedMotion) {
      trailerRafId = window.requestAnimationFrame(renderTrailerCanvas);
    }
  }

  function openTrailerModal() {
    if (!trailerModal) return;
    trailerModal.hidden = false;
    document.body.style.overflow = 'hidden';
    trailerPlaying = true;
    trailerStartMs = 0;
    if (trailerPlayToggle) trailerPlayToggle.textContent = 'Pause Preview';
    setTrailerScene(0);
    window.cancelAnimationFrame(trailerRafId);
    trailerRafId = window.requestAnimationFrame(renderTrailerCanvas);
    closeTrailerBtn?.focus();
  }

  function closeTrailerModal() {
    if (!trailerModal) return;
    trailerModal.hidden = true;
    document.body.style.overflow = '';
    window.cancelAnimationFrame(trailerRafId);
    openTrailerBtn?.focus();
  }

  openTrailerBtn?.addEventListener('click', openTrailerModal);
  closeTrailerBtn?.addEventListener('click', closeTrailerModal);
  trailerModal?.addEventListener('click', (e) => {
    if (e.target === trailerModal) closeTrailerModal();
  });

  trailerPlayToggle?.addEventListener('click', () => {
    trailerPlaying = !trailerPlaying;
    trailerPlayToggle.textContent = trailerPlaying ? 'Pause Preview' : 'Resume Preview';
    if (trailerPlaying) {
      trailerStartMs = 0;
      trailerRafId = window.requestAnimationFrame(renderTrailerCanvas);
    } else {
      window.cancelAnimationFrame(trailerRafId);
    }
  });

  chapterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      trailerStartMs = performance.now();
      setTrailerScene(Number(btn.dataset.scene || 0));
      if (!trailerPlaying || prefersReducedMotion) {
        renderTrailerCanvas(performance.now());
      }
    });
  });

  /* ========================================================================
     9. Pre-Registration Form & Confirmation Modal (No browser dialogs)
     ======================================================================== */
  const platformButtons = Array.from(document.querySelectorAll('.platform-btn'));
  const selectedPlatformInput = document.getElementById('selected-platform');
  const preregForm = document.getElementById('prereg-form');
  const callsignInput = document.getElementById('callsign-input');
  const emailInput = document.getElementById('email-input');
  const formError = document.getElementById('form-error');

  const confirmModal = document.getElementById('confirm-modal');
  const closeConfirmBtn = document.getElementById('close-confirm-btn');
  const confirmDoneBtn = document.getElementById('confirm-done-btn');

  platformButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const platform = btn.dataset.platform || 'PC';
      if (selectedPlatformInput) selectedPlatformInput.value = platform;
      platformButtons.forEach((p) => {
        const active = p === btn;
        p.classList.toggle('active', active);
        p.setAttribute('aria-checked', String(active));
      });
    });
  });

  function openConfirmModal(callsign, platform, email) {
    if (!confirmModal) return;
    const serialNum = 1000 + ((callsign.length * 791 + email.length * 313) % 8999);
    document.getElementById('pass-callsign').textContent = callsign.toUpperCase();
    document.getElementById('pass-platform').textContent = platform;
    document.getElementById('pass-email').textContent = email;
    document.getElementById('pass-serial').textContent = `AF-ORION-${serialNum}`;

    confirmModal.hidden = false;
    document.body.style.overflow = 'hidden';
    confirmDoneBtn?.focus();
  }

  function closeConfirmModal() {
    if (!confirmModal) return;
    confirmModal.hidden = true;
    document.body.style.overflow = '';
  }

  preregForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const callsign = (callsignInput?.value || '').trim();
    const email = (emailInput?.value || '').trim();
    const platform = selectedPlatformInput?.value || 'PC';

    if (callsign.length < 3) {
      formError.textContent = 'Please enter a Vanguard Callsign (at least 3 characters).';
      callsignInput?.focus();
      return;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      formError.textContent = 'Please enter a valid email address for Beta dispatch.';
      emailInput?.focus();
      return;
    }

    formError.textContent = '';
    openConfirmModal(callsign, platform, email);
    preregForm.reset();
    if (selectedPlatformInput) selectedPlatformInput.value = platform;
  });

  closeConfirmBtn?.addEventListener('click', closeConfirmModal);
  confirmDoneBtn?.addEventListener('click', closeConfirmModal);
  confirmModal?.addEventListener('click', (e) => {
    if (e.target === confirmModal) closeConfirmModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (trailerModal && !trailerModal.hidden) closeTrailerModal();
      if (confirmModal && !confirmModal.hidden) closeConfirmModal();
    }
  });
})();
