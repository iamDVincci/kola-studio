(() => {
  'use strict';

  const CURRENCY_CONFIG = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 },
    EUR: { symbol: '€', rate: 1 / 1680 }
  };

  const SHIPPING_NGN = { lagos: 8500, intl: 62000 };

  const DISASSEMBLY_STEPS = [
    {
      title: 'Sculpted Indigo Trench',
      desc: 'Double-faced indigo silk resist-dyed in Abeokuta and finished with hand-felled Parisian storm lapels.',
      origin: 'Victoria Island & Le Marais',
      priceNGN: 485000,
      pieceId: 'indigo-trench',
      c1Name: 'Storm lapels & shoulder gusset',
      c1Note: 'Hand-basted canvas collar holding crisp drape across movement',
      c2Name: 'Concealed storm placket',
      c2Note: 'Matte horn closures recessed beneath 340 gsm raw adire silk',
      p1: 'M 390 155 L 285 155 L 245 190',
      p2: 'M 390 365 L 290 365 L 255 395'
    },
    {
      title: 'Bone Linen Tailoring',
      desc: 'Unlined architectural double-breasted suit tailored in breathable Nigerian-spun heavy flax.',
      origin: 'Lagos pattern room',
      priceNGN: 420000,
      pieceId: 'bone-linen-suit',
      c1Name: 'Extended peak lapel',
      c1Note: 'Cut wide to frame collarbones while staying breathable in coastal heat',
      c2Name: 'Double-pleated drape',
      c2Note: '390 gsm unbleached flax holding sharp trouser crease line',
      p1: 'M 390 175 L 275 175 L 235 210',
      p2: 'M 390 420 L 280 420 L 238 455'
    },
    {
      title: 'Vermilion Wool Cape',
      desc: 'Sculptural brushed virgin wool cape engineered with concealed side-seam slits and horn closures.',
      origin: 'Le Marais, Paris atelier',
      priceNGN: 540000,
      pieceId: 'vermilion-cape',
      c1Name: 'Architectural shoulder yoke',
      c1Note: 'Internal canvas bridge shaping the A-line vermilion drape',
      c2Name: 'Concealed armwelt slits',
      c2Note: 'Hand-bound edge channels engineered for fluid layering',
      p1: 'M 390 145 L 290 145 L 255 180',
      p2: 'M 390 330 L 270 330 L 220 355'
    }
  ];

  // Ripe 17-point smoothstep differential-parallax wipe curve
  const WIPE_CURVE = [
    [0, 0], [0.031, 0.006], [0.134, 0.012], [0.206, 0.023], [0.278, 0.047],
    [0.34, 0.07], [0.412, 0.105], [0.485, 0.158], [0.546, 0.246], [0.583, 0.55],
    [0.62, 0.825], [0.69, 0.9], [0.79, 0.94], [0.85, 0.956], [0.93, 0.975], [1, 1]
  ];

  function sampleWipe(t) {
    for (let i = 0; i < WIPE_CURVE.length - 1; i++) {
      const [t0, v0] = WIPE_CURVE[i];
      const [t1, v1] = WIPE_CURVE[i + 1];
      if (t >= t0 && t <= t1) {
        const u = (t - t0) / (t1 - t0);
        const s = u * u * (3 - 2 * u);
        return v0 + (v1 - v0) * s;
      }
    }
    return 1;
  }

  const CHROMATIC_LOOKS = [
    {
      word: 'INDIGO',
      bg: '#172138',
      ink: '#F5F3EE',
      btnBg: '#F5F3EE',
      btnInk: '#172138',
      hero: './assets/hero-runway-coat.jpg',
      frags: ['./assets/textile-asooke-macro.jpg', './assets/atelier-portrait-dark.jpg', './assets/hero-runway-coat.jpg'],
      note: 'Indigo resist-dyed silk · Abeokuta dye pits · Soft architectural drape'
    },
    {
      word: 'ALABASTER',
      bg: '#E3DCCB',
      ink: '#171512',
      btnBg: '#171512',
      btnInk: '#F5F3EE',
      hero: './assets/look-ivory-tailoring.jpg',
      frags: ['./assets/look-ivory-tailoring.jpg', './assets/textile-asooke-macro.jpg', './assets/look-ivory-tailoring.jpg'],
      note: 'Heavy unbleached linen · Lagos pattern room · Crisp bone structure'
    },
    {
      word: 'VERMILION',
      bg: '#741C16',
      ink: '#FFF7F0',
      btnBg: '#FFF7F0',
      btnInk: '#741C16',
      hero: './assets/look-vermilion-cape.jpg',
      frags: ['./assets/textile-asooke-macro.jpg', './assets/look-vermilion-cape.jpg', './assets/atelier-portrait-dark.jpg'],
      note: 'Brushed virgin wool · Le Marais atelier · Saturated mineral pigment'
    },
    {
      word: 'OBSIDIAN',
      bg: '#111216',
      ink: '#F5F3EE',
      btnBg: '#F5F3EE',
      btnInk: '#111216',
      hero: './assets/look-obsidian-pleats.jpg',
      frags: ['./assets/atelier-portrait-dark.jpg', './assets/look-obsidian-pleats.jpg', './assets/textile-asooke-macro.jpg'],
      note: 'Permanent knife-pleated silk georgette · Deep charcoal shadow finish'
    }
  ];

  const RUNWAY_LOOKS = [
    {
      id: 'look-1',
      name: 'Harmattan Trench Edit',
      image: './assets/hero-runway-coat.jpg',
      summary: 'Full-length adire silk outer layer paired with pleated ivory trousers.',
      items: [
        { id: 'indigo-trench', title: 'Sculpted Indigo Adire Trench', priceNGN: 485000 },
        { id: 'ivory-trouser', title: 'High-Waist Bone Wool Trouser', priceNGN: 165000 }
      ]
    },
    {
      id: 'look-2',
      name: 'Alabaster Linen Uniform',
      image: './assets/look-ivory-tailoring.jpg',
      summary: 'Double-breasted bone linen jacket styled as a relaxed sculptural two-piece.',
      items: [
        { id: 'bone-linen-suit', title: 'Bone Linen Double-Breasted Suit', priceNGN: 420000 }
      ]
    },
    {
      id: 'look-3',
      name: 'Vermilion Cape Silhouette',
      image: './assets/look-vermilion-cape.jpg',
      summary: 'Dramatic structured wool cape balanced against narrow obsidian wool trousers.',
      items: [
        { id: 'vermilion-cape', title: 'Vermilion Structured Wool Cape', priceNGN: 540000 },
        { id: 'obsidian-trouser', title: 'Narrow Obsidian Tailored Trouser', priceNGN: 175000 }
      ]
    },
    {
      id: 'look-4',
      name: 'Obsidian Evening Column',
      image: './assets/look-obsidian-pleats.jpg',
      summary: 'Architectural knife-pleated floor column with hand-bound bronze inner trim.',
      items: [
        { id: 'obsidian-column', title: 'Obsidian Knife-Pleated Column', priceNGN: 510000 }
      ]
    }
  ];

  const CATALOG = [
    {
      id: 'indigo-trench',
      title: 'Sculpted Indigo Adire Trench',
      subtitle: 'Hand-dyed Abeokuta silk',
      category: 'outerwear',
      featured: true,
      priceNGN: 485000,
      image: './assets/hero-runway-coat.jpg',
      desc: 'Full-length architectural trench coat resist-dyed in indigo vats and cut with generous storm lapels and concealed horn buttons.',
      material: '100% double-faced Nigerian adire silk',
      origin: 'Dyed in Abeokuta, tailored in Lagos',
      care: 'Specialist dry clean only'
    },
    {
      id: 'bone-linen-suit',
      title: 'Bone Linen Double-Breasted Suit',
      subtitle: 'Unbleached coastal flax',
      category: 'tailoring',
      featured: true,
      priceNGN: 420000,
      image: './assets/look-ivory-tailoring.jpg',
      desc: 'Architectural jacket and wide-leg trouser cut with soft canvas chest support for breathable structure from Lagos to Paris.',
      material: '100% heavyweight unbleached linen',
      origin: 'Tailored in Victoria Island, Lagos',
      care: 'Steam lightly or dry clean'
    },
    {
      id: 'vermilion-cape',
      title: 'Vermilion Structured Wool Cape',
      subtitle: 'Double-faced virgin wool',
      category: 'outerwear',
      featured: false,
      priceNGN: 540000,
      image: './assets/look-vermilion-cape.jpg',
      desc: 'Statement outer layer sculpted over internal shoulder pads with invisible arm slits and hand-finished edges.',
      material: '100% brushed Italian virgin wool',
      origin: 'Finished in Le Marais, Paris',
      care: 'Dry clean only'
    },
    {
      id: 'obsidian-column',
      title: 'Obsidian Knife-Pleated Column',
      subtitle: 'Hand-set permanent pleats',
      category: 'evening',
      featured: false,
      priceNGN: 510000,
      image: './assets/look-obsidian-pleats.jpg',
      desc: 'Floor-skimming evening silhouette engineered with radial shoulder volume and fluid vertical pleats.',
      material: '100% pleated mulberry silk georgette',
      origin: 'Lagos & Paris joint edition',
      care: 'Hang vertically, specialist clean'
    },
    {
      id: 'asooke-stole',
      title: 'Bronze Thread Aso-Oke Stole',
      subtitle: 'Loomed metallic silk accent',
      category: 'accessories',
      featured: false,
      priceNGN: 145000,
      image: './assets/textile-asooke-macro.jpg',
      desc: 'Generous hand-loomed architectural wrap weaving matte obsidian silk with bronze and vermilion geometric threadwork.',
      material: '75% hand-spun silk, 25% metallic lurex yarn',
      origin: 'Hand-loomed in Iseyin, Oyo State',
      care: 'Dry clean flat'
    },
    {
      id: 'atelier-overcoat',
      title: 'Noir Atelier Collar Coat',
      subtitle: 'Heavy brushed wool felt',
      category: 'tailoring',
      featured: false,
      priceNGN: 495000,
      image: './assets/atelier-portrait-dark.jpg',
      desc: 'Sharp stand-collar overcoat featuring concealed placket closures and deep welt pockets lined in cupro.',
      material: '90% wool felt, 10% cashmere',
      origin: 'Finished in Paris showroom',
      care: 'Brush lightly after wear'
    }
  ];

  const state = {
    currency: 'NGN',
    category: 'all',
    disStep: 0,
    chromIdx: 0,
    chromBusy: false,
    runwayIndex: 0,
    shippingTier: 'lagos',
    bag: loadBag(),
    quickViewId: null
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem('kola_bag_v2');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem('kola_bag_v2', JSON.stringify(state.bag));
    } catch {
      // Ignore storage errors
    }
  }

  function formatMoney(ngnAmount) {
    const cfg = CURRENCY_CONFIG[state.currency];
    return cfg.symbol + Math.round(ngnAmount * cfg.rate).toLocaleString('en-US');
  }

  // Optical Hero & Footer Backdrop Typography Sizing (Coralux measureWord)
  const heroWordEl = document.getElementById('hero-backdrop-word');
  const footerWordEl = document.querySelector('.giant-footer-wordmark');
  function fitWordToContainer(el, text, ratio, maxPx, minPx, letterSpacing) {
    if (!el) return;
    const m = document.createElement('div');
    m.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap;font:800 100px/0.85 Syne,sans-serif;letter-spacing:${letterSpacing}`;
    m.textContent = text;
    document.body.append(m);
    const wRatio = m.getBoundingClientRect().width / 100;
    m.remove();
    const targetW = (el.parentElement ? el.parentElement.clientWidth : window.innerWidth) * ratio;
    const fitW = targetW / Math.max(1, wRatio);
    el.style.fontSize = `${Math.max(minPx, Math.min(fitW, maxPx))}px`;
  }
  function sizeHeroWord() {
    fitWordToContainer(heroWordEl, 'LAGOS / PARIS', 0.94, 220, 40, '-0.055em');
    fitWordToContainer(footerWordEl, 'KÓLÀ STUDIO', 0.96, 170, 26, '-0.05em');
  }
  sizeHeroWord();
  document.fonts.ready.then(sizeHeroWord);

  // Beat 02: Nullform Sticky Garment Disassembly + Leader Lines
  const disassemblySection = document.getElementById('disassembly');
  const disPlates = Array.from(document.querySelectorAll('.dis-plate'));
  const stepRadios = Array.from(document.querySelectorAll('input[name="dis-step"]'));
  const leaderP1 = document.getElementById('leader-path-1');
  const leaderP2 = document.getElementById('leader-path-2');
  const leaderD1 = document.getElementById('leader-dot-1');
  const leaderD2 = document.getElementById('leader-dot-2');

  function updateDisassemblyStep(stepIdx) {
    if (state.disStep === stepIdx && disassemblySection.dataset.step === String(stepIdx)) return;
    state.disStep = stepIdx;
    disassemblySection.dataset.step = String(stepIdx);
    stepRadios.forEach((r, i) => { r.checked = i === stepIdx; });

    const visualIdx = Math.min(2, stepIdx);
    disPlates.forEach((p, idx) => p.classList.toggle('is-active', idx === visualIdx));

    if (stepIdx < 3) {
      const d = DISASSEMBLY_STEPS[stepIdx];
      document.getElementById('dis-title').textContent = d.title;
      document.getElementById('dis-desc').textContent = d.desc;
      document.getElementById('dis-origin').textContent = d.origin;
      document.getElementById('dis-price').textContent = formatMoney(d.priceNGN);
      document.getElementById('callout-1-name').textContent = d.c1Name;
      document.getElementById('callout-1-note').textContent = d.c1Note;
      document.getElementById('callout-2-name').textContent = d.c2Name;
      document.getElementById('callout-2-note').textContent = d.c2Note;
      leaderP1.setAttribute('d', d.p1);
      leaderP2.setAttribute('d', d.p2);
      const end1 = d.p1.split(' ').slice(-2);
      const end2 = d.p2.split(' ').slice(-2);
      leaderD1.setAttribute('cx', end1[0]);
      leaderD1.setAttribute('cy', end1[1]);
      leaderD2.setAttribute('cx', end2[0]);
      leaderD2.setAttribute('cy', end2[1]);
    }
    renderBundleDrawer();
  }

  function renderBundleDrawer() {
    const bundleItems = [
      { id: 'indigo-trench', title: 'Sculpted Indigo Adire Trench', priceNGN: 485000 },
      { id: 'bone-linen-suit', title: 'Bone Linen Double-Breasted Suit', priceNGN: 420000 },
      { id: 'vermilion-cape', title: 'Vermilion Structured Wool Cape', priceNGN: 540000 }
    ];
    const rawTotal = bundleItems.reduce((s, x) => s + x.priceNGN, 0);
    const discounted = Math.round(rawTotal * 0.9);
    document.getElementById('bundle-items').innerHTML = bundleItems.map((it) => `
      <div class="bundle-item-row">
        <span>${it.title}</span>
        <span class="tabular-val">${formatMoney(it.priceNGN)}</span>
      </div>
    `).join('');
    document.getElementById('bundle-strike').textContent = formatMoney(rawTotal);
    document.getElementById('bundle-final').textContent = formatMoney(discounted);
  }

  stepRadios.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const idx = Number(e.target.value);
      const isSticky = window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isSticky) {
        const rect = disassemblySection.getBoundingClientRect();
        const top = rect.top + window.scrollY;
        const travel = Math.max(1, disassemblySection.offsetHeight - window.innerHeight);
        const target = idx === 0 ? 0.02 : (idx / 3) * 0.95;
        window.scrollTo({ top: top + travel * target, behavior: 'smooth' });
      } else {
        updateDisassemblyStep(idx);
      }
    });
  });

  document.getElementById('dis-inspect-btn').addEventListener('click', () => {
    const pieceId = DISASSEMBLY_STEPS[Math.min(2, state.disStep)].pieceId;
    openQuickView(pieceId);
  });

  document.getElementById('add-bundle-btn').addEventListener('click', () => {
    const size = document.querySelector('input[name="bundle-size"]:checked')?.value || 'M';
    ['indigo-trench', 'bone-linen-suit', 'vermilion-cape'].forEach((id) => {
      const item = CATALOG.find((c) => c.id === id);
      if (item) addToBag(item.id, `${item.title} (Bundle 10% off)`, Math.round(item.priceNGN * 0.9), size, item.image);
    });
    openBagDrawer();
  });

  // Beat 03: Ripe 17-Point Smoothstep Chromatic Lookbook Switcher
  const chromStage = document.getElementById('chromatic-stage');
  const chromDeckA = document.getElementById('chrom-deck-a');
  const chromDeckB = document.getElementById('chrom-deck-b');
  const chromTabs = Array.from(document.querySelectorAll('.chrom-tab'));
  const chromNote = document.getElementById('chrom-note');

  function buildChromSlideHTML(look) {
    const fontPx = Math.max(54, Math.min(window.innerWidth * 0.16, 220));
    return `
      <p class="chrom-bg-word" style="font-size:${fontPx}px">${look.word}</p>
      <figure class="chrom-frag frag-1 chamfer-frame"><img src="${look.frags[0]}" alt="" loading="lazy"></figure>
      <figure class="chrom-frag frag-2 chamfer-frame"><img src="${look.frags[1]}" alt="" loading="lazy"></figure>
      <figure class="chrom-frag frag-3 chamfer-frame"><img src="${look.frags[2]}" alt="" loading="lazy"></figure>
      <figure class="chrom-hero-plate chamfer-frame"><img src="${look.hero}" alt="${look.word} silhouette"></figure>
    `;
  }

  function applyChromTheme(look) {
    chromStage.style.backgroundColor = look.bg;
    chromStage.style.color = look.ink;
    chromStage.style.setProperty('--chrom-btn-bg', look.btnBg);
    chromStage.style.setProperty('--chrom-btn-ink', look.btnInk);
    chromNote.textContent = look.note;
    chromTabs.forEach((tab, i) => {
      const active = i === state.chromIdx;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
  }

  function setChromatic(nextIdx, dir = 1) {
    if (state.chromBusy || nextIdx === state.chromIdx) return;
    const targetLook = CHROMATIC_LOOKS[nextIdx];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    state.chromIdx = nextIdx;
    applyChromTheme(targetLook);

    if (reduced) {
      chromDeckA.innerHTML = buildChromSlideHTML(targetLook);
      return;
    }

    state.chromBusy = true;
    chromDeckB.innerHTML = buildChromSlideHTML(targetLook);
    chromDeckB.style.opacity = '1';
    chromDeckB.style.zIndex = '2';
    chromDeckA.style.zIndex = '4';

    const outWord = chromDeckA.querySelector('.chrom-bg-word');
    const outHero = chromDeckA.querySelector('.chrom-hero-plate');
    const inWord = chromDeckB.querySelector('.chrom-bg-word');
    const inHero = chromDeckB.querySelector('.chrom-hero-plate');
    const inFrags = Array.from(chromDeckB.querySelectorAll('.chrom-frag'));

    const startTime = performance.now();
    const duration = 970;

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const frac = sampleWipe(t);
      const cutPct = (frac * 100).toFixed(2);

      // Clip outgoing slide from directional edge
      chromDeckA.style.clipPath = dir >= 0
        ? `inset(0 ${cutPct}% 0 0)`
        : `inset(0 0 0 ${cutPct}%)`;

      // Outgoing 14% counter-drift
      const outShift = (-dir * 14 * frac).toFixed(2);
      if (outHero) outHero.style.transform = `translate3d(${outShift}%, 0, 0)`;
      if (outWord) outWord.style.transform = `translate3d(${(-dir * 22 * frac).toFixed(2)}%, 0, 0)`;

      // Incoming differential parallax decay (.50 -> .92)
      const rem = Math.max(0, Math.min(1, (0.92 - t) / 0.42));
      const sq = rem * rem;
      if (inWord) inWord.style.transform = `translate3d(${(dir * 40 * sq).toFixed(2)}%, 0, 0)`;
      if (inHero) inHero.style.transform = `translate3d(${(dir * 15 * sq).toFixed(2)}%, 0, 0)`;
      inFrags.forEach((f) => {
        f.style.transform = `translate3d(${(dir * 55 * sq).toFixed(2)}%, 0, 0)`;
      });

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        chromDeckA.innerHTML = buildChromSlideHTML(targetLook);
        chromDeckA.style.clipPath = '';
        chromDeckB.style.opacity = '0';
        chromDeckB.innerHTML = '';
        state.chromBusy = false;
      }
    }
    requestAnimationFrame(step);
  }

  chromDeckA.innerHTML = buildChromSlideHTML(CHROMATIC_LOOKS[0]);
  applyChromTheme(CHROMATIC_LOOKS[0]);

  chromTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.chrom);
      setChromatic(idx, idx > state.chromIdx ? 1 : -1);
    });
  });

  document.getElementById('chrom-prev').addEventListener('click', () => {
    setChromatic((state.chromIdx - 1 + CHROMATIC_LOOKS.length) % CHROMATIC_LOOKS.length, -1);
  });
  document.getElementById('chrom-next').addEventListener('click', () => {
    setChromatic((state.chromIdx + 1) % CHROMATIC_LOOKS.length, 1);
  });

  let chromTouchX = null;
  chromStage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    chromTouchX = e.clientX;
  });
  chromStage.addEventListener('pointerup', (e) => {
    if (chromTouchX === null) return;
    const dx = e.clientX - chromTouchX;
    chromTouchX = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) setChromatic((state.chromIdx + 1) % CHROMATIC_LOOKS.length, 1);
      else setChromatic((state.chromIdx - 1 + CHROMATIC_LOOKS.length) % CHROMATIC_LOOKS.length, -1);
    }
  });

  // Beat 04: Aster 3D Perspective Runway Carousel
  const runwayTrack = document.getElementById('runway-track');
  const runwayStage = document.getElementById('runway-stage');
  const runwayCounter = document.getElementById('runway-counter');

  function renderRunway() {
    runwayTrack.innerHTML = RUNWAY_LOOKS.map((look, i) => `
      <article class="p-slide" data-runway-idx="${i}" tabindex="0" role="button" aria-label="Select ${look.name}">
        <figure class="chamfer-frame">
          <img src="${look.image}" alt="${look.name}" loading="lazy">
        </figure>
      </article>
    `).join('');

    runwayTrack.querySelectorAll('.p-slide').forEach((slide) => {
      const selectSlide = () => {
        state.runwayIndex = Number(slide.dataset.runwayIdx);
        updateRunwayUI();
      };
      slide.addEventListener('click', selectSlide);
      slide.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectSlide();
        }
      });
    });
    updateRunwayUI();
  }

  function updateRunwayUI() {
    const n = RUNWAY_LOOKS.length;
    const slides = Array.from(runwayTrack.querySelectorAll('.p-slide'));
    slides.forEach((slide, i) => {
      let diff = (i - state.runwayIndex + n) % n;
      if (diff === 0) slide.dataset.rel = '0';
      else if (diff === 1) slide.dataset.rel = '1';
      else if (diff === n - 1) slide.dataset.rel = '-1';
      else slide.dataset.rel = 'far';
    });

    runwayCounter.textContent = `${state.runwayIndex + 1} / ${n}`;
    const look = RUNWAY_LOOKS[state.runwayIndex];
    const totalLookPrice = look.items.reduce((sum, item) => sum + item.priceNGN, 0);
    document.getElementById('look-name').textContent = look.name;
    document.getElementById('look-price').textContent = formatMoney(totalLookPrice);
    document.getElementById('look-summary').textContent = look.summary;
    document.getElementById('look-garments').innerHTML = look.items.map((item) => `
      <div class="look-garment-item">
        <span>${item.title}</span>
        <span>${formatMoney(item.priceNGN)}</span>
      </div>
    `).join('');
  }

  document.getElementById('runway-prev').addEventListener('click', () => {
    state.runwayIndex = (state.runwayIndex - 1 + RUNWAY_LOOKS.length) % RUNWAY_LOOKS.length;
    updateRunwayUI();
  });
  document.getElementById('runway-next').addEventListener('click', () => {
    state.runwayIndex = (state.runwayIndex + 1) % RUNWAY_LOOKS.length;
    updateRunwayUI();
  });
  runwayStage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      state.runwayIndex = (state.runwayIndex + 1) % RUNWAY_LOOKS.length;
      updateRunwayUI();
    } else if (e.key === 'ArrowLeft') {
      state.runwayIndex = (state.runwayIndex - 1 + RUNWAY_LOOKS.length) % RUNWAY_LOOKS.length;
      updateRunwayUI();
    }
  });

  document.getElementById('add-look-btn').addEventListener('click', () => {
    const selectedSize = document.querySelector('input[name="runway-size"]:checked')?.value || 'M';
    const look = RUNWAY_LOOKS[state.runwayIndex];
    look.items.forEach((item) => {
      const catItem = CATALOG.find((c) => c.id === item.id);
      addToBag(item.id, item.title, item.priceNGN, selectedSize, catItem ? catItem.image : look.image);
    });
    openBagDrawer();
  });

  // Beat 05: Cursor-Spotlight Dual-Layer Textile Reveal
  const spotlightStage = document.getElementById('spotlight-stage');
  const spotlightSlider = document.getElementById('spotlight-slider');
  let spotlightRaf = null;
  spotlightStage.addEventListener('pointermove', (e) => {
    const rect = spotlightStage.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    if (spotlightRaf) cancelAnimationFrame(spotlightRaf);
    spotlightRaf = requestAnimationFrame(() => {
      spotlightStage.style.setProperty('--mx', `${xPct.toFixed(2)}%`);
      spotlightStage.style.setProperty('--my', `${yPct.toFixed(2)}%`);
      spotlightStage.style.setProperty('--mr', '165px');
    });
  });
  spotlightSlider.addEventListener('input', (e) => {
    const val = Number(e.target.value);
    spotlightStage.style.setProperty('--mx', `${val}%`);
    spotlightStage.style.setProperty('--my', '50%');
    spotlightStage.style.setProperty('--mr', `${110 + val * 1.4}px`);
  });

  // Beat 06: Collection Archive + Quick View + Bag
  const collectionGrid = document.getElementById('collection-grid');
  const quickViewModal = document.getElementById('quickview-modal');
  const bagDrawer = document.getElementById('bag-drawer');
  const openBagBtn = document.getElementById('open-bag-btn');
  const bagCountEl = document.getElementById('bag-count');

  function renderCollection() {
    const items = CATALOG.filter((item) => state.category === 'all' || item.category === state.category);
    const isAll = state.category === 'all';
    collectionGrid.innerHTML = items.map((item) => `
      <article class="piece-card ${isAll ? (item.featured ? 'is-featured' : '') : 'is-category-view'}" data-piece-id="${item.id}" tabindex="0" role="button" aria-label="Inspect ${item.title}">
        <div class="piece-thumb chamfer-frame">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
        </div>
        <div class="piece-meta-row">
          <h3>${item.title}</h3>
          <span class="piece-price">${formatMoney(item.priceNGN)}</span>
        </div>
        <p class="piece-subtitle">${item.subtitle}</p>
      </article>
    `).join('');

    collectionGrid.querySelectorAll('.piece-card').forEach((card) => {
      const open = () => openQuickView(card.dataset.pieceId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  document.querySelectorAll('input[name="cat-filter"]').forEach((input) => {
    input.addEventListener('change', (e) => {
      state.category = e.target.value;
      renderCollection();
    });
  });

  document.querySelectorAll('input[name="currency"]').forEach((input) => {
    input.addEventListener('change', (e) => {
      state.currency = e.target.value;
      updateDisassemblyStep(state.disStep);
      renderBundleDrawer();
      updateRunwayUI();
      renderCollection();
      renderBag();
      if (state.quickViewId) {
        const piece = CATALOG.find((c) => c.id === state.quickViewId);
        if (piece) document.getElementById('qv-price').textContent = formatMoney(piece.priceNGN);
      }
    });
  });

  function openQuickView(pieceId) {
    const piece = CATALOG.find((c) => c.id === pieceId);
    if (!piece) return;
    state.quickViewId = pieceId;
    document.getElementById('qv-img').src = piece.image;
    document.getElementById('qv-img').alt = piece.title;
    document.getElementById('qv-title').textContent = piece.title;
    document.getElementById('qv-price').textContent = formatMoney(piece.priceNGN);
    document.getElementById('qv-desc').textContent = piece.desc;
    document.getElementById('qv-material').textContent = piece.material;
    document.getElementById('qv-origin').textContent = piece.origin;
    document.getElementById('qv-care').textContent = piece.care;
    quickViewModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    quickViewModal.hidden = true;
    state.quickViewId = null;
    document.body.style.overflow = '';
  }

  document.getElementById('qv-close').addEventListener('click', closeQuickView);
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeQuickView();
  });

  document.getElementById('qv-add-btn').addEventListener('click', () => {
    const piece = CATALOG.find((c) => c.id === state.quickViewId);
    if (!piece) return;
    const selectedSize = document.querySelector('input[name="qv-size"]:checked')?.value || 'M';
    addToBag(piece.id, piece.title, piece.priceNGN, selectedSize, piece.image);
    closeQuickView();
    openBagDrawer();
  });

  function addToBag(id, title, priceNGN, size, image) {
    const existing = state.bag.find((entry) => entry.id === id && entry.size === size && entry.priceNGN === priceNGN);
    if (existing) existing.qty += 1;
    else state.bag.push({ id, title, priceNGN, size, image, qty: 1 });
    saveBag();
    renderBag();
    openBagBtn.classList.add('is-bumped');
    setTimeout(() => openBagBtn.classList.remove('is-bumped'), 260);
  }

  function renderBag() {
    bagCountEl.textContent = String(state.bag.reduce((s, e) => s + e.qty, 0));
    const bagItemsEl = document.getElementById('bag-items');
    const bagShippingEl = document.getElementById('bag-shipping');
    const bagTotalEl = document.getElementById('bag-total');

    if (state.bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your shopping bag is currently empty.</p>';
      bagShippingEl.textContent = formatMoney(0);
      bagTotalEl.textContent = formatMoney(0);
      return;
    }

    bagItemsEl.innerHTML = state.bag.map((entry, idx) => `
      <div class="bag-item">
        <img src="${entry.image}" alt="${entry.title}">
        <div class="bag-item-meta">
          <div class="bag-item-top">
            <span>${entry.title}</span>
            <span>${formatMoney(entry.priceNGN * entry.qty)}</span>
          </div>
          <span class="bag-item-size">Size ${entry.size}</span>
          <div class="bag-item-controls">
            <div class="qty-group">
              <button type="button" data-qty-action="dec" data-idx="${idx}" aria-label="Decrease quantity">−</button>
              <span>${entry.qty}</span>
              <button type="button" data-qty-action="inc" data-idx="${idx}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-link" data-remove-idx="${idx}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');

    bagItemsEl.querySelectorAll('[data-qty-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        if (btn.dataset.qtyAction === 'inc') state.bag[idx].qty += 1;
        else {
          state.bag[idx].qty -= 1;
          if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
        }
        saveBag();
        renderBag();
      });
    });

    bagItemsEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.bag.splice(Number(btn.dataset.removeIdx), 1);
        saveBag();
        renderBag();
      });
    });

    const subtotal = state.bag.reduce((s, e) => s + e.priceNGN * e.qty, 0);
    const shipping = SHIPPING_NGN[state.shippingTier];
    bagShippingEl.textContent = formatMoney(shipping);
    bagTotalEl.textContent = formatMoney(subtotal + shipping);
  }

  function openBagDrawer() {
    document.getElementById('checkout-status').textContent = '';
    bagDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBagDrawer() {
    bagDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  openBagBtn.addEventListener('click', openBagDrawer);
  document.getElementById('close-bag-btn').addEventListener('click', closeBagDrawer);
  bagDrawer.addEventListener('click', (e) => {
    if (e.target === bagDrawer) closeBagDrawer();
  });

  document.querySelectorAll('input[name="shipping-tier"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.shippingTier = e.target.value;
      renderBag();
    });
  });

  document.getElementById('checkout-btn').addEventListener('click', () => {
    const status = document.getElementById('checkout-status');
    if (state.bag.length === 0) {
      status.textContent = 'Add at least one piece to request dispatch.';
      return;
    }
    const ref = 'KOLA-' + Math.floor(100000 + Math.random() * 900000);
    status.textContent = `Dispatch reservation ${ref} confirmed. Our Lagos and Paris client desk will follow up with tracking details.`;
    state.bag = [];
    saveBag();
    renderBag();
  });

  // Mobile Menu & Newsletter
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  mobileMenuBtn.addEventListener('click', () => {
    const open = mobileNavDrawer.hidden;
    mobileNavDrawer.hidden = !open;
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  });
  mobileNavDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNavDrawer.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('newsletter-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletter-email');
    const status = document.getElementById('newsletter-status');
    if (!emailInput.value || !emailInput.validity.valid) {
      status.textContent = 'Enter a valid email address to receive lookbook releases.';
      return;
    }
    status.textContent = 'Subscribed to KÓLÀ Studio seasonal dispatches.';
    emailInput.value = '';
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!quickViewModal.hidden) closeQuickView();
      if (!bagDrawer.hidden) closeBagDrawer();
    }
  });

  // 60fps rAF Scroll Engine (Header + Orbital Hero Counter-Parallax + Sticky Disassembly)
  const siteHeader = document.getElementById('site-header');
  const heroStage = document.getElementById('hero-stage');
  const heroCenterFigure = document.getElementById('hero-center-figure');
  let ticking = false;

  function onScroll() {
    ticking = false;
    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const vw = window.innerWidth;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    siteHeader.classList.toggle('is-scrolled', scrollY > 40);
    if (reduced) return;

    const heroRect = heroStage.getBoundingClientRect();
    const heroP = Math.max(0, Math.min(1, -heroRect.top / Math.max(1, heroRect.height)));
    heroWordEl.style.setProperty('--hero-word-y', `${(heroP * 68).toFixed(1)}px`);
    heroCenterFigure.style.setProperty('--hero-fig-y', `${(heroP * -26).toFixed(1)}px`);

    if (vw > 900) {
      const disRect = disassemblySection.getBoundingClientRect();
      const travel = Math.max(1, disassemblySection.offsetHeight - vh);
      const p = Math.max(0, Math.min(1, -disRect.top / travel));
      const stepIdx = p < 0.24 ? 0 : p < 0.52 ? 1 : p < 0.78 ? 2 : 3;
      updateDisassemblyStep(stepIdx);
    }
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    sizeHeroWord();
    onScroll();
  }, { passive: true });

  updateDisassemblyStep(0);
  renderBundleDrawer();
  renderRunway();
  renderCollection();
  renderBag();
  onScroll();
})();
