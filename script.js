(() => {
  'use strict';

  const CURRENCY_CONFIG = {
    NGN: { symbol: '₦', rate: 1, decimals: 0 },
    USD: { symbol: '$', rate: 1 / 1550, decimals: 0 },
    EUR: { symbol: '€', rate: 1 / 1680, decimals: 0 }
  };

  const SHIPPING_NGN = {
    lagos: 8500,
    intl: 62000
  };

  const DISASSEMBLY_DATA = [
    {
      title: 'Sculpted Indigo Trench',
      desc: 'Cut from crisp double-faced indigo silk resist-dyed in Abeokuta and finished with hand-felled Parisian storm lapels.',
      weight: '340 gsm raw adire silk',
      origin: 'Victoria Island & Le Marais',
      cut: 'Dropped shoulder gusset with internal storm belt',
      pieceId: 'indigo-trench'
    },
    {
      title: 'Bone Linen Tailoring',
      desc: 'Unlined architectural double-breasted suit tailored in breathable Nigerian-spun heavy flax for warm coastal climates.',
      weight: '390 gsm dense unbleached linen',
      origin: 'Lagos pattern room',
      cut: 'Extended peak lapel and wide double-pleated trouser',
      pieceId: 'bone-linen-suit'
    },
    {
      title: 'Vermilion Wool Cape',
      desc: 'Sculptural brushed virgin wool cape engineered with concealed side-seam slits and horn closures.',
      weight: '520 gsm double-faced merino wool',
      origin: 'Paris atelier',
      cut: 'A-line architectural drape over structured shoulder yoke',
      pieceId: 'vermilion-cape'
    },
    {
      title: 'Obsidian Pleated Column',
      desc: 'Permanent knife-pleated evening silhouette anchored by an architectural high collar and raw silk hem binding.',
      weight: '280 gsm pleated silk georgette',
      origin: 'Victoria Island & Le Marais',
      cut: 'Full-length fluted column with concealed side zip',
      pieceId: 'obsidian-column'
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
    activeDisassembly: 0,
    runwayIndex: 0,
    shippingTier: 'lagos',
    bag: loadBag(),
    quickViewId: null
  };

  function loadBag() {
    try {
      const raw = localStorage.getItem('kola_bag_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBag() {
    try {
      localStorage.setItem('kola_bag_v1', JSON.stringify(state.bag));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  function formatMoney(ngnAmount) {
    const cfg = CURRENCY_CONFIG[state.currency];
    const converted = Math.round(ngnAmount * cfg.rate);
    return cfg.symbol + converted.toLocaleString('en-US');
  }

  // DOM References
  const siteHeader = document.getElementById('site-header');
  const heroStage = document.getElementById('hero-stage');
  const heroBackdropType = document.getElementById('hero-backdrop-type');
  const heroVisualLayer = document.getElementById('hero-visual-layer');
  const disassemblySection = document.getElementById('disassembly');
  const stagePlates = Array.from(document.querySelectorAll('.stage-plate.is-wipe'));
  const glassPaneBar = document.getElementById('glass-pane-bar');
  const disRadios = Array.from(document.querySelectorAll('input[name="disassembly-step"]'));
  const disTitle = document.getElementById('dis-title');
  const disDesc = document.getElementById('dis-desc');
  const disWeight = document.getElementById('dis-weight');
  const disOrigin = document.getElementById('dis-origin');
  const disCut = document.getElementById('dis-cut');
  const disInspectBtn = document.getElementById('dis-inspect-btn');

  const runwayTrack = document.getElementById('runway-track');
  const runwayStage = document.getElementById('runway-stage');
  const lookName = document.getElementById('look-name');
  const lookPrice = document.getElementById('look-price');
  const lookSummary = document.getElementById('look-summary');
  const lookGarments = document.getElementById('look-garments');
  const addLookBtn = document.getElementById('add-look-btn');

  const spotlightStage = document.getElementById('spotlight-stage');
  const spotlightSlider = document.getElementById('spotlight-slider');

  const collectionGrid = document.getElementById('collection-grid');
  const quickViewModal = document.getElementById('quickview-modal');
  const qvClose = document.getElementById('qv-close');
  const qvImg = document.getElementById('qv-img');
  const qvTitle = document.getElementById('qv-title');
  const qvPrice = document.getElementById('qv-price');
  const qvDesc = document.getElementById('qv-desc');
  const qvMaterial = document.getElementById('qv-material');
  const qvOrigin = document.getElementById('qv-origin');
  const qvCare = document.getElementById('qv-care');
  const qvAddBtn = document.getElementById('qv-add-btn');

  const bagDrawer = document.getElementById('bag-drawer');
  const openBagBtn = document.getElementById('open-bag-btn');
  const closeBagBtn = document.getElementById('close-bag-btn');
  const bagCountEl = document.getElementById('bag-count');
  const bagItemsEl = document.getElementById('bag-items');
  const bagShippingEl = document.getElementById('bag-shipping');
  const bagTotalEl = document.getElementById('bag-total');
  const checkoutBtn = document.getElementById('checkout-btn');
  const checkoutStatus = document.getElementById('checkout-status');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');

  // Disassembly UI update
  function updateDisassemblyCopy(index) {
    if (state.activeDisassembly === index) return;
    state.activeDisassembly = index;
    const item = DISASSEMBLY_DATA[index];
    disTitle.textContent = item.title;
    disDesc.textContent = item.desc;
    disWeight.textContent = item.weight;
    disOrigin.textContent = item.origin;
    disCut.textContent = item.cut;
    disRadios.forEach((r, i) => {
      r.checked = i === index;
    });
  }

  function setDisassemblyPlateManual(index) {
    updateDisassemblyCopy(index);
    stagePlates.forEach((plate, idx) => {
      const plateIndex = idx + 1;
      plate.style.clipPath = index >= plateIndex ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)';
    });
    if (glassPaneBar) glassPaneBar.style.opacity = '0';
  }

  disRadios.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      const idx = Number(e.target.value);
      const isDesktopSticky = window.innerWidth > 900 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isDesktopSticky) {
        const rect = disassemblySection.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const maxTravel = Math.max(1, disassemblySection.offsetHeight - window.innerHeight);
        const targetProgress = idx === 0 ? 0.02 : (idx / 3) * 0.96;
        window.scrollTo({ top: sectionTop + maxTravel * targetProgress, behavior: 'smooth' });
      } else {
        setDisassemblyPlateManual(idx);
      }
    });
  });

  disInspectBtn.addEventListener('click', () => {
    const pieceId = DISASSEMBLY_DATA[state.activeDisassembly].pieceId;
    openQuickView(pieceId);
  });

  // Runway Carousel
  function renderRunway() {
    runwayTrack.innerHTML = RUNWAY_LOOKS.map((look, i) => `
      <article class="runway-slide ${i === state.runwayIndex ? 'is-active' : ''}" data-runway-idx="${i}">
        <img src="${look.image}" alt="${look.name}" loading="lazy">
        <p class="runway-slide-caption">${look.name}</p>
      </article>
    `).join('');

    runwayTrack.querySelectorAll('.runway-slide').forEach((slide) => {
      slide.addEventListener('click', () => {
        state.runwayIndex = Number(slide.dataset.runwayIdx);
        updateRunwayUI();
      });
    });
    updateRunwayUI();
  }

  function updateRunwayUI() {
    const slides = Array.from(runwayTrack.querySelectorAll('.runway-slide'));
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === state.runwayIndex);
    });

    const activeSlide = slides[state.runwayIndex];
    if (activeSlide) {
      const offset = activeSlide.offsetLeft;
      runwayTrack.style.transform = `translate3d(-${offset}px, 0, 0)`;
    }

    const look = RUNWAY_LOOKS[state.runwayIndex];
    const totalLookPrice = look.items.reduce((sum, item) => sum + item.priceNGN, 0);
    lookName.textContent = look.name;
    lookPrice.textContent = formatMoney(totalLookPrice);
    lookSummary.textContent = look.summary;
    lookGarments.innerHTML = look.items.map((item) => `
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

  addLookBtn.addEventListener('click', () => {
    const selectedSize = document.querySelector('input[name="runway-size"]:checked')?.value || 'M';
    const look = RUNWAY_LOOKS[state.runwayIndex];
    look.items.forEach((item) => {
      const catItem = CATALOG.find((c) => c.id === item.id);
      addToBag(
        item.id,
        item.title,
        item.priceNGN,
        selectedSize,
        catItem ? catItem.image : look.image
      );
    });
    openBagDrawer();
  });

  // Spotlight Dual-Layer Textile Reveal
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

  // Collection Grid
  function renderCollection() {
    const items = CATALOG.filter((item) => state.category === 'all' || item.category === state.category);
    collectionGrid.innerHTML = items.map((item) => `
      <article class="piece-card ${item.featured && state.category === 'all' ? 'is-featured' : ''}" data-piece-id="${item.id}" tabindex="0" role="button" aria-label="Inspect ${item.title}">
        <div class="piece-thumb">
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
      updateRunwayUI();
      renderCollection();
      renderBag();
      if (state.quickViewId) {
        const piece = CATALOG.find((c) => c.id === state.quickViewId);
        if (piece) qvPrice.textContent = formatMoney(piece.priceNGN);
      }
    });
  });

  // Quick-View Modal
  function openQuickView(pieceId) {
    const piece = CATALOG.find((c) => c.id === pieceId);
    if (!piece) return;
    state.quickViewId = pieceId;
    qvImg.src = piece.image;
    qvImg.alt = piece.title;
    qvTitle.textContent = piece.title;
    qvPrice.textContent = formatMoney(piece.priceNGN);
    qvDesc.textContent = piece.desc;
    qvMaterial.textContent = piece.material;
    qvOrigin.textContent = piece.origin;
    qvCare.textContent = piece.care;
    quickViewModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeQuickView() {
    quickViewModal.hidden = true;
    state.quickViewId = null;
    document.body.style.overflow = '';
  }

  qvClose.addEventListener('click', closeQuickView);
  quickViewModal.addEventListener('click', (e) => {
    if (e.target === quickViewModal) closeQuickView();
  });

  qvAddBtn.addEventListener('click', () => {
    const piece = CATALOG.find((c) => c.id === state.quickViewId);
    if (!piece) return;
    const selectedSize = document.querySelector('input[name="qv-size"]:checked')?.value || 'M';
    addToBag(piece.id, piece.title, piece.priceNGN, selectedSize, piece.image);
    closeQuickView();
    openBagDrawer();
  });

  // Bag Management
  function addToBag(id, title, priceNGN, size, image) {
    const existing = state.bag.find((entry) => entry.id === id && entry.size === size);
    if (existing) {
      existing.qty += 1;
    } else {
      state.bag.push({ id, title, priceNGN, size, image, qty: 1 });
    }
    saveBag();
    renderBag();
  }

  function renderBag() {
    const totalCount = state.bag.reduce((sum, entry) => sum + entry.qty, 0);
    bagCountEl.textContent = String(totalCount);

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
        if (btn.dataset.qtyAction === 'inc') {
          state.bag[idx].qty += 1;
        } else {
          state.bag[idx].qty -= 1;
          if (state.bag[idx].qty <= 0) state.bag.splice(idx, 1);
        }
        saveBag();
        renderBag();
      });
    });

    bagItemsEl.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.removeIdx);
        state.bag.splice(idx, 1);
        saveBag();
        renderBag();
      });
    });

    const subtotal = state.bag.reduce((sum, entry) => sum + entry.priceNGN * entry.qty, 0);
    const shipping = SHIPPING_NGN[state.shippingTier];
    bagShippingEl.textContent = formatMoney(shipping);
    bagTotalEl.textContent = formatMoney(subtotal + shipping);
  }

  function openBagDrawer() {
    checkoutStatus.textContent = '';
    bagDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeBagDrawer() {
    bagDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  openBagBtn.addEventListener('click', openBagDrawer);
  closeBagBtn.addEventListener('click', closeBagDrawer);
  bagDrawer.addEventListener('click', (e) => {
    if (e.target === bagDrawer) closeBagDrawer();
  });

  document.querySelectorAll('input[name="shipping-tier"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      state.shippingTier = e.target.value;
      renderBag();
    });
  });

  checkoutBtn.addEventListener('click', () => {
    if (state.bag.length === 0) {
      checkoutStatus.textContent = 'Add at least one piece to request dispatch.';
      return;
    }
    const ref = 'KOLA-' + Math.floor(100000 + Math.random() * 900000);
    checkoutStatus.textContent = `Dispatch reservation ${ref} confirmed. Our Lagos and Paris client desk will follow up with tracking details.`;
    state.bag = [];
    saveBag();
    renderBag();
  });

  // Mobile Menu & Newsletter
  mobileMenuBtn.addEventListener('click', () => {
    const isHidden = mobileNavDrawer.hidden;
    mobileNavDrawer.hidden = !isHidden;
    mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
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

  // Single 60fps rAF Scroll Choreography Engine
  let scrollTicking = false;
  function updateOnScroll() {
    scrollTicking = false;

    // Batch layout reads first
    const scrollY = window.scrollY;
    const viewportH = window.innerHeight;
    const viewportW = window.innerWidth;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heroRect = heroStage.getBoundingClientRect();
    const disRect = disassemblySection.getBoundingClientRect();
    const disHeight = disassemblySection.offsetHeight;

    // Header surface separation
    siteHeader.classList.toggle('is-scrolled', scrollY > 40);

    if (reducedMotion) return;

    // Hero layered occlusion counter-parallax
    const heroProgress = Math.max(0, Math.min(1, -heroRect.top / Math.max(1, heroRect.height)));
    heroBackdropType.style.setProperty('--hero-type-y', `${(heroProgress * 64).toFixed(1)}px`);
    heroVisualLayer.style.setProperty('--hero-img-y', `${(heroProgress * -28).toFixed(1)}px`);

    // Desktop sticky disassembly glass-pane wipe
    if (viewportW > 900) {
      const travel = Math.max(1, disHeight - viewportH);
      const progress = Math.max(0, Math.min(1, -disRect.top / travel));

      // 3 transitions across 0..1 progress
      const activeIdx = progress < 0.25 ? 0 : progress < 0.58 ? 1 : progress < 0.86 ? 2 : 3;
      updateDisassemblyCopy(activeIdx);

      let activeTransitionPct = -1;
      stagePlates.forEach((plate, idx) => {
        const start = idx / 3;
        const end = (idx + 1) / 3;
        const local = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        const rightInset = ((1 - local) * 100).toFixed(2);
        plate.style.clipPath = `inset(0 0 0 ${rightInset}%)`;
        if (local > 0.02 && local < 0.98) {
          activeTransitionPct = local * 100;
        }
      });

      if (glassPaneBar) {
        if (activeTransitionPct >= 0) {
          glassPaneBar.style.opacity = '1';
          glassPaneBar.style.transform = `translate3d(${activeTransitionPct}%, 0, 0)`;
        } else {
          glassPaneBar.style.opacity = '0';
        }
      }
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    updateRunwayUI();
    updateOnScroll();
  }, { passive: true });

  // Initialize
  renderRunway();
  renderCollection();
  renderBag();
  updateOnScroll();
})();
