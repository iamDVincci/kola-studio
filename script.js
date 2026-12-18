(() => {
  'use strict';

  const CURRENCY_CONFIG = {
    NGN: { symbol: '₦', rate: 1 },
    USD: { symbol: '$', rate: 1 / 1550 },
    EUR: { symbol: '€', rate: 1 / 1680 }
  };

  const SHIPPING_NGN = { lagos: 8500, intl: 62000 };
  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

  const LOOKS = [
    {
      slug: 'emerald-adire',
      name: 'Emerald Adire',
      subtitle: 'Hand-dyed jewel emerald adire duchess silk',
      bg: '#0B3D2E',
      ink: '#F5F3EE',
      btnBg: '#F5F3EE',
      btnInk: '#0B3D2E',
      word: 'EMERALD',
      note: 'Jewel emerald adire duchess silk · Abeokuta dye pits · Sculpted puff shoulders',
      img640: './assets/look-01-emerald-640.webp',
      img1080: './assets/look-01-emerald-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '36%' },
        { n: 2, x: '66%', y: '51%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'emerald-gown',
          name: 'Adire Puff-Shoulder Gown',
          category: 'dresses',
          featured: true,
          priceNGN: 680000,
          img: './assets/item-1-1.webp',
          desc: 'Floor-length jewel-emerald duchess silk gown hand-dyed in Abeokuta with pleated puff shoulders and bias flare.',
          material: '100% double-faced Nigerian adire duchess silk',
          origin: 'Dyed in Abeokuta, tailored in Victoria Island',
          care: 'Specialist silk dry clean only'
        },
        {
          id: 'gold-wrist-cuff',
          name: 'Hammered Gold Wrist Cuff',
          category: 'accessories',
          featured: false,
          priceNGN: 125000,
          img: './assets/item-1-2.webp',
          desc: 'Sculptural open wrist cuff hand-forged in Lagos from recycled gold-plated brass with organic hammered facets.',
          material: '18k gold-plated forged brass',
          origin: 'Lagos metalwork studio',
          care: 'Wipe with dry soft cloth'
        },
        {
          id: 'emerald-slingback',
          name: 'Emerald Satin Slingbacks',
          category: 'footwear',
          featured: false,
          priceNGN: 195000,
          img: './assets/item-1-3.webp',
          desc: 'Pointed couture slingback pumps wrapped in emerald silk satin over a sculpted 85mm architectural heel.',
          material: 'Silk satin upper, Italian calfskin sole',
          origin: 'Finished in Milan for KÓLÀ Paris',
          care: 'Store in dust bag'
        }
      ]
    },
    {
      slug: 'saffron-origami',
      name: 'Saffron Origami',
      subtitle: 'Sunlit saffron stiffened organza midi dress',
      bg: '#B87409',
      ink: '#FFFDF8',
      btnBg: '#FFFDF8',
      btnInk: '#784800',
      word: 'SAFFRON',
      note: 'Sunlit saffron stiffened silk organza · Folded peplum · Woven gold clutch',
      img640: './assets/look-02-saffron-640.webp',
      img1080: './assets/look-02-saffron-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '38%' },
        { n: 2, x: '34%', y: '56%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'saffron-organza-dress',
          name: 'Saffron Organza Midi Dress',
          category: 'dresses',
          featured: true,
          priceNGN: 540000,
          img: './assets/item-2-1.webp',
          desc: 'Off-shoulder sunlit saffron silk organza dress sculpted with crisp origami peplum wings and tailored pencil skirt.',
          material: '100% triple-weave silk organza',
          origin: 'Lagos pattern room',
          care: 'Cool steam or dry clean'
        },
        {
          id: 'woven-gold-clutch',
          name: 'Woven Gold Minaudiere',
          category: 'accessories',
          featured: false,
          priceNGN: 210000,
          img: './assets/item-2-2.webp',
          desc: 'Hand-plaited metallic lambskin evening clutch with brushed brass clasp engineered to fit modern essentials.',
          material: 'Plaited metallic lambskin, brass frame',
          origin: 'Victoria Island leather workshop',
          care: 'Keep away from moisture'
        },
        {
          id: 'ivory-sculptural-sandal',
          name: 'Ivory Sculptural Sandals',
          category: 'footwear',
          featured: false,
          priceNGN: 175000,
          img: './assets/item-2-3.webp',
          desc: 'Alabaster nappa leather heeled sandals featuring delicate cross straps and a flared architectural heel.',
          material: '100% supple calf leather',
          origin: 'Paris & Lagos joint edition',
          care: 'Condition leather lightly'
        }
      ]
    },
    {
      slug: 'cobalt-asooke',
      name: 'Cobalt Aso-Oke',
      subtitle: 'Hand-loomed electric cobalt aso-oke and opera cape',
      bg: '#133686',
      ink: '#F5F7FF',
      btnBg: '#F5F7FF',
      btnInk: '#133686',
      word: 'COBALT',
      note: 'Hand-loomed royal cobalt aso-oke · Sweeping silk opera cape · Pointed mules',
      img640: './assets/look-03-cobalt-640.webp',
      img1080: './assets/look-03-cobalt-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '40%' },
        { n: 2, x: '56%', y: '22%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'cobalt-cape-dress',
          name: 'Cobalt Aso-Oke Cape Dress',
          category: 'dresses',
          featured: false,
          priceNGN: 720000,
          img: './assets/item-3-1.webp',
          desc: 'Structured hand-loomed aso-oke mini dress paired with an attached floor-grazing royal cobalt silk opera cape.',
          material: 'Hand-loomed Iseyin cotton-silk aso-oke & duchess satin',
          origin: 'Loomed in Iseyin, tailored in Lagos',
          care: 'Specialist dry clean only'
        },
        {
          id: 'silver-drop-earrings',
          name: 'Brushed Silver Drop Earrings',
          category: 'accessories',
          featured: false,
          priceNGN: 95000,
          img: './assets/item-3-2.webp',
          desc: 'Hollow-cast organic twisted hoop drops in satin-brushed sterling silver for featherlight movement.',
          material: '925 brushed sterling silver',
          origin: 'Le Marais studio',
          care: 'Polish with silver cloth'
        },
        {
          id: 'cobalt-mules',
          name: 'Cobalt Satin Pointed Mules',
          category: 'footwear',
          featured: false,
          priceNGN: 185000,
          img: './assets/item-3-3.webp',
          desc: 'Sleek royal-blue satin slip-on mules balanced on a slender 80mm stiletto heel.',
          material: 'Silk satin & leather footbed',
          origin: 'Finished in Milan for KÓLÀ',
          care: 'Store in dust bag'
        }
      ]
    },
    {
      slug: 'fuchsia-pleat',
      name: 'Fuchsia Pleat',
      subtitle: 'Asymmetric knife-pleated magenta silk georgette column',
      bg: '#881350',
      ink: '#FFF5FA',
      btnBg: '#FFF5FA',
      btnInk: '#881350',
      word: 'FUCHSIA',
      note: 'Permanent knife-pleated silk georgette · Sculpted shoulder bow · Rose-gold heels',
      img640: './assets/look-04-fuchsia-640.webp',
      img1080: './assets/look-04-fuchsia-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '34%' },
        { n: 2, x: '63%', y: '53%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'fuchsia-pleat-gown',
          name: 'Fuchsia Knife-Pleated Gown',
          category: 'dresses',
          featured: false,
          priceNGN: 610000,
          img: './assets/item-4-1.webp',
          desc: 'Fluid magenta silk georgette column engineered with permanent sunburst pleats and an asymmetric sculpted shoulder bow.',
          material: '100% pleated mulberry silk georgette',
          origin: 'Pleated in Paris, finished in Lagos',
          care: 'Hang vertically, specialist clean'
        },
        {
          id: 'obsidian-box-clutch',
          name: 'Obsidian Lacquer Box Clutch',
          category: 'accessories',
          featured: false,
          priceNGN: 165000,
          img: './assets/item-4-2.webp',
          desc: 'Faceted mirror-gloss black resin hard clutch lined in suede with a concealed brushed-gold push latch.',
          material: 'Hand-polished resin & suede lining',
          origin: 'Paris atelier',
          care: 'Buff with microfibre cloth'
        },
        {
          id: 'rosegold-heels',
          name: 'Rose-Gold Strappy Heels',
          category: 'footwear',
          featured: false,
          priceNGN: 190000,
          img: './assets/item-4-3.webp',
          desc: 'Metallic rose-gold nappa leather evening sandals with cross-instep ankle wrap and cushioned sole.',
          material: 'Metallic calfskin leather',
          origin: 'Lagos & Paris joint edition',
          care: 'Wipe with dry cloth'
        }
      ]
    },
    {
      slug: 'tangerine-silk',
      name: 'Tangerine Silk',
      subtitle: 'Luminous tangerine liquid duchess satin draped dress',
      bg: '#B83C14',
      ink: '#FFF9F5',
      btnBg: '#FFF9F5',
      btnInk: '#8F2909',
      word: 'TANGERINE',
      note: 'Liquid tangerine duchess satin · High collar drape · Cast bronze neckpiece',
      img640: './assets/look-05-tangerine-640.webp',
      img1080: './assets/look-05-tangerine-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '44%' },
        { n: 2, x: '50%', y: '21%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'tangerine-satin-dress',
          name: 'Tangerine Draped Satin Dress',
          category: 'dresses',
          featured: false,
          priceNGN: 520000,
          img: './assets/item-5-1.webp',
          desc: 'One-shoulder liquid tangerine satin midi dress sculpted with an asymmetric collar fold and waterfall hip drape.',
          material: '100% heavy duchess silk satin',
          origin: 'Victoria Island atelier',
          care: 'Specialist silk clean'
        },
        {
          id: 'bronze-collar-necklace',
          name: 'Cast Bronze Collar Necklace',
          category: 'accessories',
          featured: false,
          priceNGN: 145000,
          img: './assets/item-5-2.webp',
          desc: 'Twisted sculptural bronze neckpiece inspired by West African bronze casting, shaped to rest along the collarbone.',
          material: 'Lost-wax cast architectural bronze',
          origin: 'Benin & Lagos artisan collective',
          care: 'Keep dry in pouch'
        },
        {
          id: 'bronze-sandals',
          name: 'Bronze Leather Heel Sandals',
          category: 'footwear',
          featured: false,
          priceNGN: 170000,
          img: './assets/item-5-3.webp',
          desc: 'Warm antique-bronze leather minimalist evening sandals with sleek crossover ankle framing.',
          material: 'Burnished calfskin leather',
          origin: 'Finished in Milan for KÓLÀ',
          care: 'Condition leather lightly'
        }
      ]
    },
    {
      slug: 'amethyst-lantern',
      name: 'Amethyst Lantern',
      subtitle: 'Royal amethyst silk-taffeta corset lantern dress',
      bg: '#421A63',
      ink: '#FAF6FF',
      btnBg: '#FAF6FF',
      btnInk: '#421A63',
      word: 'AMETHYST',
      note: 'Royal amethyst silk taffeta · Boned corset · Architectural lantern skirt',
      img640: './assets/look-06-amethyst-640.webp',
      img1080: './assets/look-06-amethyst-1080.webp',
      pins: [
        { n: 1, x: '50%', y: '54%' },
        { n: 2, x: '50%', y: '37%' },
        { n: 3, x: '50%', y: '91%' }
      ],
      items: [
        {
          id: 'amethyst-lantern-dress',
          name: 'Amethyst Corset Lantern Dress',
          category: 'dresses',
          featured: false,
          priceNGN: 640000,
          img: './assets/item-6-1.webp',
          desc: 'Architectural strapless boned bodice joined to a dramatic gathered silk-taffeta bubble lantern skirt.',
          material: '100% crisp Italian silk taffeta',
          origin: 'Tailored in Le Marais, Paris',
          care: 'Specialist dry clean only'
        },
        {
          id: 'crystal-silk-sash',
          name: 'Crystal Silk Couture Sash',
          category: 'accessories',
          featured: false,
          priceNGN: 115000,
          img: './assets/item-6-2.webp',
          desc: 'Hand-beaded crystal and violet taffeta waist sash engineered to cinch evening gowns and coats.',
          material: 'Silk taffeta & cut glass crystal',
          origin: 'Hand-beaded in Lagos',
          care: 'Spot clean gently'
        },
        {
          id: 'violet-satin-pumps',
          name: 'Violet Satin Couture Pumps',
          category: 'footwear',
          featured: false,
          priceNGN: 180000,
          img: './assets/item-6-3.webp',
          desc: 'Classic sharp-toe violet silk satin court pumps with cushioned leather lining.',
          material: 'Silk satin & leather sole',
          origin: 'Finished in Milan for KÓLÀ',
          care: 'Store in dust bag'
        }
      ]
    }
  ];

  // Add 2 additional atelier couture gowns so The Atelier Rail showcases all 8 dresses
  const EXTRA_RAIL_ITEMS = [
    {
      id: 'turquoise-kaftan-gown',
      name: 'Turquoise Jacquard Kaftan Gown',
      category: 'dresses',
      featured: false,
      priceNGN: 640000,
      img: './assets/item-7-1.webp',
      lookName: 'Peacock Jacquard',
      desc: 'Peacock-turquoise and spun-gold woven silk jacquard caftan evening gown cut with sweeping architectural kimono sleeves.',
      material: '100% Italian silk jacquard',
      origin: 'Loomed in Como, finished in Lagos',
      care: 'Specialist dry clean only'
    },
    {
      id: 'crimson-tiered-gown',
      name: 'Crimson Tiered Silk Gown',
      category: 'dresses',
      featured: false,
      priceNGN: 665000,
      img: './assets/item-8-1.webp',
      lookName: 'Crimson Faille',
      desc: 'Vermilion-crimson silk faille evening gown engineered with a sculpted sweetheart bodice and cascading asymmetric ruffle hem.',
      material: '100% heavy silk faille',
      origin: 'Victoria Island & Le Marais',
      care: 'Specialist dry clean only'
    }
  ];

  // Build flat catalog & variant ID map (starting 7100000000000)
  const ALL_ITEMS = [];
  const VARIANT_MAP = new Map();
  let nextVariantId = 7100000000000;

  LOOKS.forEach((look, lookIdx) => {
    look.items.forEach((item, itemIdx) => {
      const variants = SIZES.map((sz) => {
        const vid = nextVariantId++;
        const vObj = { id: vid, a: true, o: [sz] };
        VARIANT_MAP.set(vid, { item, size: sz, lookIdx });
        return vObj;
      });
      item.variants = variants;
      item.lookIdx = lookIdx;
      item.lookName = look.name;
      item.cardNum = itemIdx + 1;
      item.anchor = `#look-${lookIdx + 1}-${itemIdx + 1}`;
      ALL_ITEMS.push(item);
    });
  });

  EXTRA_RAIL_ITEMS.forEach((item, idx) => {
    const variants = SIZES.map((sz) => {
      const vid = nextVariantId++;
      const vObj = { id: vid, a: true, o: [sz] };
      VARIANT_MAP.set(vid, { item, size: sz, lookIdx: 6 + idx });
      return vObj;
    });
    item.variants = variants;
    item.lookIdx = 6 + idx;
    item.cardNum = 1;
    item.anchor = `#rail`;
    ALL_ITEMS.push(item);
  });

  // Curated 12-item Archive grid (6 dresses + 3 bags/jewelry + 3 signature heels) = zero orphan rows
  const ARCHIVE_IDS = [
    'emerald-gown',
    'saffron-organza-dress',
    'cobalt-cape-dress',
    'fuchsia-pleat-gown',
    'tangerine-satin-dress',
    'amethyst-lantern-dress',
    'woven-gold-clutch',
    'obsidian-box-clutch',
    'bronze-collar-necklace',
    'emerald-slingback',
    'cobalt-mules',
    'rosegold-heels'
  ];

  const RAIL_DRESS_IDS = [
    'emerald-gown',
    'saffron-organza-dress',
    'cobalt-cape-dress',
    'fuchsia-pleat-gown',
    'tangerine-satin-dress',
    'amethyst-lantern-dress',
    'turquoise-kaftan-gown',
    'crimson-tiered-gown'
  ];

  const RAIL_BOX = {
    side: [[44, 905, 170], [44, 865, 511], [44, 895, 850], [44, 895, 1190], [1068, 875, 169], [1068, 865, 511], [1068, 894, 852], [1068, 920, 1192]],
    front: [[44, 807, 170], [44, 863, 510], [44, 694, 851], [44, 895, 1172], [1068, 875, 170], [1068, 853, 510], [1068, 636, 850], [1068, 810, 1189]],
    back: [[44, 802, 170], [44, 858, 509], [44, 695, 850], [44, 895, 1206], [1068, 875, 169], [1068, 863, 510], [1068, 641, 850], [1068, 819, 1189]]
  };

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

  const state = {
    currency: 'NGN',
    category: 'all',
    chromIdx: 0,
    shippingTier: 'lagos',
    quickViewId: null
  };

  function formatMoney(ngnAmount) {
    const cfg = CURRENCY_CONFIG[state.currency];
    const val = Math.round(ngnAmount * cfg.rate);
    return cfg.symbol + val.toLocaleString('en-US');
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  // 1. Hydrate <runway-section> DOM before upgrading custom element
  const actorsMount = document.getElementById('rw-actors-mount');
  const heroesMount = document.getElementById('rw-heroes-mount');
  const ticksMount = document.getElementById('rw-ticks-mount');
  const panelsMount = document.getElementById('rw-panels-mount');

  actorsMount.innerHTML = LOOKS.map((look, i) => `
    <div class="rw__model" data-rw-model data-index="${i}" aria-hidden="true">
      <span class="rw__shadow" aria-hidden="true"></span>
      <div class="rw__figure" style="--rw-ar: 0.5625;">
        <div class="rw__art">
          <img
            src="${look.img640}"
            srcset="${look.img640} 640w, ${look.img1080} 1080w"
            sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
            loading="eager"
            decoding="async"
            data-model-image
            alt="${look.name}"
            width="1080"
            height="1920"
            draggable="false"
          >
          <button type="button" class="rw__hit" data-rw-go="${i}" aria-label="Look ${i + 1}: ${look.name}" tabindex="-1"></button>
        </div>
      </div>
    </div>
  `).join('');

  heroesMount.innerHTML = LOOKS.map((look, i) => {
    const pinsHtml = look.pins.map((pin, pi) => {
      const item = look.items[pi];
      return `
        <button type="button" class="rw__pin" data-rw-pin="${pin.n}" data-tip="${item.name}" style="left:${pin.x};top:${pin.y};--pi:${pin.n}" aria-label="${pin.n}: ${item.name}" tabindex="-1">
          <span class="rw__pin-dot">${pin.n}</span>
        </button>
      `;
    }).join('');
    return `
      <div class="rw__hero ${i === 0 ? 'is-on' : ''}" data-rw-hero data-index="${i}" data-name="${look.name}" data-label="Look ${i + 1}: ${look.name}" data-probe="${look.img640}" aria-hidden="${i === 0 ? 'false' : 'true'}">
        <div class="rw__morph">
          <span class="rw__shadow" aria-hidden="true"></span>
          <div class="rw__figure" style="--rw-ar: 0.5625;">
            <div class="rw__art">
              <img
                src="${look.img640}"
                srcset="${look.img640} 640w, ${look.img1080} 1080w"
                sizes="(min-width: 1800px) 540px, (min-width: 750px) 420px, 320px"
                loading="eager"
                decoding="async"
                data-model-image
                alt="${look.name}"
                width="1080"
                height="1920"
                draggable="false"
              >
              <button type="button" class="rw__zoom" data-rw-zoom aria-label="View look: ${look.name}" tabindex="${i === 0 ? '0' : '-1'}"></button>
              <div class="rw__pins">${pinsHtml}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');

  ticksMount.innerHTML = LOOKS.map((look, i) => `
    <button type="button" class="rw__tick" data-rw-tick="${i}" aria-current="${i === 0 ? 'true' : 'false'}" aria-label="Look ${i + 1}: ${look.name}">
      <span class="rw__tick-bar"></span>
      <span class="rw__tick-label">${pad2(i + 1)}<span class="rw__tick-name">&nbsp;&nbsp;${look.name}</span></span>
    </button>
  `).join('');

  panelsMount.innerHTML = LOOKS.map((look, i) => {
    const sumNGN = look.items.reduce((s, it) => s + it.priceNGN, 0);
    const bundleNGN = Math.round(sumNGN * 0.9);
    const itemsHtml = look.items.map((item, idx) => {
      const pickerId = `Picker-kola-${look.slug}-${idx + 1}`;
      const radioName = `Opt-${pickerId}`;
      const pillsHtml = SIZES.map((sz, sIdx) => `
        <label class="rw__pill">
          <input type="radio" name="${radioName}" value="${sz}" data-rw-option="0" ${sIdx === 2 ? 'checked' : ''}>
          <span class="rw__pill-label">${sz}</span>
        </label>
      `).join('');
      const variantsJson = JSON.stringify(item.variants);

      return `
        <li class="rw__item" data-rw-card="${idx + 1}" style="--i:${idx + 1}" data-title="${item.name}">
          <a class="rw__media" href="${item.anchor}" tabindex="-1" aria-hidden="true">
            <img src="${item.img}" alt="" loading="lazy">
            <span class="rw__num">${idx + 1}</span>
          </a>
          <div class="rw__info">
            <span class="rw__type">KÓLÀ STUDIO</span>
            <a class="rw__name" href="#collection" data-qv-open="${item.id}">${item.name}</a>
            <span class="rw__price"><span data-price-ngn="${item.priceNGN}">${formatMoney(item.priceNGN)}</span></span>
          </div>
          <button type="button" class="rw__add" data-rw-add aria-expanded="false" aria-controls="${pickerId}" aria-label="Add to bag: ${item.name}" data-added-label="Added to bag: ${item.name}">
            <svg class="rw__i-plus" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>
            <svg class="rw__i-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 7"/></svg>
            <svg class="rw__i-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
          </button>
          <div class="rw__picker" id="${pickerId}" data-rw-picker hidden>
            <div class="rw__picker-head">
              <span class="rw__picker-thumb" aria-hidden="true"><img src="${item.img}" alt=""></span>
              <span class="rw__picker-meta">
                <span class="rw__picker-title">${item.name}</span>
                <span class="rw__picker-price" data-price-ngn="${item.priceNGN}">${formatMoney(item.priceNGN)}</span>
              </span>
              <button type="button" class="rw__picker-close" data-rw-pick-close aria-label="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
              </button>
            </div>
            <fieldset class="rw__opt">
              <legend class="rw__opt-name">Fit / Size</legend>
              <div class="rw__opt-values">${pillsHtml}</div>
            </fieldset>
            <button type="button" class="rw__confirm" data-rw-confirm>
              <span data-rw-confirm-label data-add="Add to bag">Add to bag</span>
              <span class="rw__sr"> : ${item.name}</span>
            </button>
            <script type="application/json" data-rw-variants>${variantsJson}</script>
          </div>
        </li>
      `;
    }).join('');

    return `
      <div class="rw__look-panel ${i === 0 ? 'is-in' : ''}" data-rw-panel="${i}" ${i === 0 ? '' : 'hidden'}>
        <div class="rw__mhead">
          <span class="rw__mhead-title">${look.name}</span>
          <span class="rw__label">3 pieces</span>
        </div>
        <ul class="rw__items" role="list">${itemsHtml}</ul>
        <div class="rw__bundle has-rule">
          <p class="rw__msg" data-rw-msg role="status" aria-live="polite"></p>
          <div class="rw__bundle-row">
            <div class="rw__bundle-copy">
              <span class="rw__bundle-title">Complete the look</span>
              <span class="rw__bundle-note">Bundle all 3 and save 10%</span>
            </div>
            <div class="rw__bundle-price">
              <s data-price-ngn="${sumNGN}">${formatMoney(sumNGN)}</s>
              <strong data-price-ngn="${bundleNGN}">${formatMoney(bundleNGN)}</strong>
            </div>
          </div>
          <button type="button" class="rw__cta" data-rw-all>
            <span class="rw__cta-add">Add full look to bag</span>
            <span class="rw__cta-m">Add full look · <span data-price-ngn="${bundleNGN}">${formatMoney(bundleNGN)}</span></span>
            <span class="rw__cta-done">Full look in your bag</span>
            <svg class="rw__i-arrow" width="22" height="12" viewBox="0 0 26 14" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h24M19 1l6 6-6 6"/></svg>
            <svg class="rw__i-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 3a9 9 0 1 1-9 9"/></svg>
          </button>
        </div>
        <template data-rw-pieces-text>3 pieces</template>
      </div>
    `;
  }).join('');

  // 2. Decode helper & Unified Bag Store (window.RunwayBag)
  window.decodeRunwayImage = (image) => {
    const reveal = () => {
      if (typeof image.decode === 'function') {
        image.decode().then(() => image.classList.add('is-decoded')).catch(() => {
          if (image.naturalWidth) image.classList.add('is-decoded');
        });
      } else if (image.naturalWidth) {
        image.classList.add('is-decoded');
      }
    };
    if (image.complete && image.naturalWidth) reveal();
    else image.addEventListener('load', reveal, { once: true });
  };

  window.RunwayBag = (() => {
    const storageKey = 'kola_bag_v3';
    let entries = [];
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
      if (Array.isArray(saved)) {
        entries = saved
          .filter((e) => e && Number.isSafeInteger(e.id) && Number.isSafeInteger(e.quantity) && e.quantity > 0 && e.quantity <= 20 && VARIANT_MAP.has(e.id))
          .slice(0, 50);
      }
    } catch {
      entries = [];
    }

    const save = () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(entries));
      } catch {
        // ignore storage errors
      }
    };

    const notify = (message) => {
      const status = document.getElementById('bag-status');
      status.textContent = message;
      status.classList.add('is-on');
      clearTimeout(status.hideTimer);
      status.hideTimer = setTimeout(() => status.classList.remove('is-on'), 2600);
    };

    function render() {
      const totalCount = entries.reduce((sum, e) => sum + e.quantity, 0);
      document.querySelectorAll('[data-cart-count]').forEach((el) => {
        el.textContent = String(totalCount);
      });

      const list = document.getElementById('bag-items');
      const shipBox = document.getElementById('bag-ship-box');
      const shipEl = document.getElementById('bag-shipping');
      const totalEl = document.getElementById('bag-total');
      const exportBtn = document.getElementById('export-bag');
      const reserveBtn = document.getElementById('reserve-bag');

      list.replaceChildren();
      if (!entries.length) {
        const empty = document.createElement('p');
        empty.className = 'bag-note';
        empty.textContent = 'Your bag is empty. Select a size on any runway piece or archive card to add it.';
        list.append(empty);
        shipBox.hidden = true;
        exportBtn.disabled = true;
        reserveBtn.disabled = true;
        return;
      }

      shipBox.hidden = false;
      exportBtn.disabled = false;
      reserveBtn.disabled = false;

      let subtotalNGN = 0;
      entries.forEach((entry, idx) => {
        const hit = VARIANT_MAP.get(entry.id);
        if (!hit) return;
        const unitNGN = entry.bundle ? Math.round(hit.item.priceNGN * 0.9) : hit.item.priceNGN;
        const lineNGN = unitNGN * entry.quantity;
        subtotalNGN += lineNGN;

        const row = document.createElement('div');
        row.className = 'bag-row';

        const img = document.createElement('img');
        img.src = hit.item.img;
        img.alt = hit.item.name;

        const details = document.createElement('div');
        const title = document.createElement('h3');
        title.textContent = entry.bundle ? `${hit.item.name} (Bundle 10% off)` : hit.item.name;

        const meta = document.createElement('p');
        meta.textContent = `Size ${hit.size} · ${formatMoney(lineNGN)}`;

        const qtyGroup = document.createElement('div');
        qtyGroup.className = 'qty-group';
        const decBtn = document.createElement('button');
        decBtn.type = 'button';
        decBtn.textContent = '−';
        decBtn.setAttribute('aria-label', 'Decrease quantity');
        decBtn.onclick = () => {
          entry.quantity -= 1;
          if (entry.quantity <= 0) entries.splice(idx, 1);
          save();
          render();
        };

        const qtyVal = document.createElement('span');
        qtyVal.textContent = String(entry.quantity);

        const incBtn = document.createElement('button');
        incBtn.type = 'button';
        incBtn.textContent = '+';
        incBtn.setAttribute('aria-label', 'Increase quantity');
        incBtn.onclick = () => {
          entry.quantity = Math.min(20, entry.quantity + 1);
          save();
          render();
        };

        qtyGroup.append(decBtn, qtyVal, incBtn);
        details.append(title, meta, qtyGroup);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'bag-remove-btn';
        remove.textContent = '×';
        remove.setAttribute('aria-label', `Remove ${hit.item.name}`);
        remove.onclick = () => {
          entries.splice(idx, 1);
          save();
          render();
        };

        row.append(img, details, remove);
        list.append(row);
      });

      const shipNGN = SHIPPING_NGN[state.shippingTier] || 8500;
      shipEl.textContent = `Courier delivery: ${formatMoney(shipNGN)}`;
      totalEl.textContent = `Estimated total: ${formatMoney(subtotalNGN + shipNGN)}`;
    }

    async function add(items, options = {}) {
      const isBundle = Boolean(options.bundle) || items.length >= 3;
      for (const reqItem of items) {
        if (!Number.isSafeInteger(reqItem.id) || reqItem.quantity < 1 || !VARIANT_MAP.has(reqItem.id)) {
          throw new Error('Please choose an available size.');
        }
        const existing = entries.find((e) => e.id === reqItem.id && Boolean(e.bundle) === isBundle);
        if (existing) existing.quantity = Math.min(20, existing.quantity + reqItem.quantity);
        else entries.push({ id: reqItem.id, quantity: reqItem.quantity, bundle: isBundle });
      }
      save();
      render();
      const bagBtn = document.getElementById('open-bag');
      bagBtn.classList.add('is-bumped');
      setTimeout(() => bagBtn.classList.remove('is-bumped'), 260);
      notify(items.length === 1 ? 'Piece saved to your bag' : 'Look saved to your bag');
    }

    function openDialog() {
      document.getElementById('bag-reserve-status').textContent = '';
      render();
      const dlg = document.getElementById('bag-dialog');
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    }

    document.getElementById('open-bag').addEventListener('click', openDialog);
    document.getElementById('close-bag').addEventListener('click', () => {
      const dlg = document.getElementById('bag-dialog');
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    });
    document.getElementById('bag-dialog').addEventListener('click', (event) => {
      if (event.target === event.currentTarget) {
        const r = event.currentTarget.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) {
          event.currentTarget.close();
        }
      }
    });

    document.querySelectorAll('input[name="shipping-tier"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.shippingTier = e.target.value;
        render();
      });
    });

    document.getElementById('export-bag').addEventListener('click', () => {
      const lines = [
        'KÓLÀ STUDIO : COUTURE SHORTLIST',
        `Currency: ${state.currency} · Lagos & Paris Ateliers`,
        ''
      ];
      entries.forEach((e) => {
        const hit = VARIANT_MAP.get(e.id);
        if (!hit) return;
        const unitNGN = e.bundle ? Math.round(hit.item.priceNGN * 0.9) : hit.item.priceNGN;
        lines.push(`${hit.item.name} · Size ${hit.size} · Quantity ${e.quantity} · ${formatMoney(unitNGN * e.quantity)}`);
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'kola-studio-shortlist.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    document.getElementById('reserve-bag').addEventListener('click', () => {
      if (!entries.length) return;
      const ref = 'KOLA-' + Math.floor(100000 + Math.random() * 900000);
      document.getElementById('bag-reserve-status').textContent =
        `Dispatch reservation ${ref} confirmed. Our Lagos and Paris client desk will send tracking confirmation shortly.`;
      entries = [];
      save();
      render();
    });

    render();
    return { add, render, openDialog };
  })();

  // 3. Exact <runway-section> Custom Element Definition
  (() => {
    if (customElements.get('runway-section')) return;

    const FEEL = { soft: [60, 0.05], balanced: [95, 0.04], snappy: [160, 0.03] };
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const TAU = Math.PI * 2;

    class RunwaySection extends HTMLElement {
      connectedCallback() {
        if (this._ready) return;
        this._ready = true;
        this.querySelectorAll('[data-rw-clone]').forEach((x) => x.remove());
        this.stage = this.querySelector('[data-rw-stage]');
        this.actorLayer = this.querySelector('[data-rw-actors]');
        this.heroes = Array.from(this.querySelectorAll('[data-rw-hero]'));
        this.base = Array.from(this.querySelectorAll('[data-rw-model]'));
        this.n = this.heroes.length;
        if (!this.n || !this.stage) return;

        this.panels = Array.from(this.querySelectorAll('[data-rw-panel]'));
        this.ticks = Array.from(this.querySelectorAll('[data-rw-tick]'));
        this.piecesEl = this.querySelector('[data-rw-pieces]');
        this.liveEl = this.querySelector('[data-rw-live]');
        this.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.design = !!(window.SiteEditor && SiteEditor.designMode);
        if (this.design) this.classList.add('rw--design');

        this.classList.add('rw--js');
        if (this.reduce || this.design) this.classList.add('is-revealed');
        this.lb = this.querySelector('[data-rw-lb]');
        this.lbStage = this.querySelector('[data-rw-lb-stage]');

        const f = FEEL[this.dataset.feel] || FEEL.balanced;
        this.K = f[0];
        this.C = 2 * Math.sqrt(f[0]);
        this.lag = f[1];
        this.blurOn = this.dataset.blur === 'true';
        this.motionBlur = this.dataset.mblur === 'true';
        this.speed = parseInt(this.dataset.speed || '5000', 10);

        this.N = this.n * Math.ceil(8 / this.n);
        const els = [];
        for (let a = 0; a < this.N; a++) {
          let el = this.base[a % this.n];
          if (a >= this.n) {
            el = el.cloneNode(true);
            el.setAttribute('data-rw-clone', '');
            el.querySelectorAll('img').forEach((x) => x.setAttribute('loading', 'lazy'));
            this.actorLayer.appendChild(el);
          }
          els.push(el);
        }

        this.index = 0;
        this.target = 0;
        this.cur = 0;
        this.vel = 0;
        const start = this.reduce || this.design ? 0 : 1.15;
        this.sim = els.map((el, a) => ({
          el, a, look: a % this.n, hit: el.querySelector('[data-rw-go]'),
          x: a + start, v: 0, g: a + start, prev: a, trip: false, from: 0, blur: -1, w: 0
        }));
        this.cur = -start;

        this.step = this.step.bind(this);
        this.onScroll = this.onScroll.bind(this);
        this.querySelectorAll('img[data-model-image]').forEach(window.decodeRunwayImage);
        this.measure();
        this.bind();
        this.setIndex(0, { silent: true });
        this.initPickers();
        this.heroes.forEach((h, i) => this.findFeet(h, i));

        this.io = new IntersectionObserver((entries) => {
          this.visible = entries[0].isIntersecting;
          if (this.visible) this.kick();
        }, { threshold: 0 });
        this.io.observe(this);

        if (!this.classList.contains('is-revealed')) {
          this.revealIO = new IntersectionObserver((entries) => {
            if (!entries[0].isIntersecting) return;
            this.revealIO.disconnect();
            requestAnimationFrame(() => requestAnimationFrame(() => this.classList.add('is-revealed')));
          }, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
          this.revealIO.observe(this);
        }

        if (this.dataset.autoplay === 'true' && !this.reduce && !this.design && this.mode !== 'scroll') this.play(true);
      }

      disconnectedCallback() {
        cancelAnimationFrame(this.raf);
        this.raf = null;
        clearTimeout(this.autoTimer);
        clearTimeout(this.snapT);
        this.ro && this.ro.disconnect();
        this.io && this.io.disconnect();
        this.revealIO && this.revealIO.disconnect();
        if (this._cursor) { cancelAnimationFrame(this._cursor.raf); this._cursor.raf = null; }
        clearTimeout(this._zoomT);
        if (this._host) {
          this._host.querySelectorAll('[data-rw-picker]').forEach((pk) => { pk.hidden = true; this.dock(pk); });
          this._host.remove();
          this._host = null;
        }
        window.removeEventListener('scroll', this.onScroll);
        window.removeEventListener('resize', this._onResize);
        document.removeEventListener('visibilitychange', this._onVis);
        this._ready = false;
      }

      findFeet(hero, look) {
        const url = hero.dataset.probe;
        if (!url) return;
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          try {
            const w = 48, h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
            const c = document.createElement('canvas');
            c.width = w; c.height = h;
            const ctx = c.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(img, 0, 0, w, h);
            const d = ctx.getImageData(0, 0, w, h).data;
            let last = -1;
            for (let y = h - 1; y >= 0 && last < 0; y--) {
              for (let x = 0; x < w; x++) {
                if (d[(y * w + x) * 4 + 3] > 40) { last = y; break; }
              }
            }
            if (last < 0) return;
            const foot = clamp((h - 1 - last) / h, 0, 0.4).toFixed(4);
            hero.style.setProperty('--rw-foot', foot);
            this.sim.forEach((s) => { if (s.look === look) s.el.style.setProperty('--rw-foot', foot); });
          } catch (_) {
            // keep 0 offset
          }
        };
        img.src = url;
      }

      measure() {
        const mobile = window.matchMedia('(max-width: 749px)').matches;
        const style = mobile ? (this.dataset.mstyle || 'classic') : this.dataset.style;
        this.mode = style === 'line' || style === 'cinema' ? 'cinema' : (style === 'classic' ? 'classic' : 'ring');
        this.mobile = mobile;
        if (!mobile && this._host) {
          this._host.querySelectorAll('[data-rw-picker]').forEach((pk) => this.dock(pk));
          this.syncPicking();
        }
        this.classList.toggle('rw--ring', this.mode === 'ring');
        this.classList.toggle('rw--classic', this.mode === 'classic');
        this.morph = false;

        this.style.height = '';
        const vw = window.innerWidth, ih = window.innerHeight;
        if (!(mobile && this._vh && vw === this._vw && Math.abs(ih - this._vh) < 160)) {
          this._vw = vw;
          this._vh = ih;
        }
        const heightMode = (mobile ? this.dataset.mheightMode : this.dataset.heightMode) || 'original';
        const heightValue = Number(mobile ? this.dataset.mheightVh : this.dataset.heightVh) || 100;
        if (heightMode === 'custom') {
          this.frameH = this._vh * clamp(heightValue, 50, 120) / 100;
        } else {
          this.frameH = Math.max(460, this._vh - (this.dataset.fit === 'true' ? this.headerHeight() : 0));
        }
        this.style.setProperty('--rw-frame-h', Math.round(this.frameH) + 'px');

        const r = this.stage.getBoundingClientRect();
        this.W = r.width;
        this.H = r.height;
        this.fs = this.mode === 'ring' ? 1.08 : 1;
        const room = this.mode === 'ring'
          ? (this.H - 34 - 18) / this.fs
          : this.H - (this.mobile ? 24 : 36) - 18;
        this.modelH = Math.max(200, Math.round(room));
        this.stage.style.setProperty('--rw-model-h', this.modelH + 'px');
        this.style.setProperty('--rw-fs', String(this.fs));

        if (this.mode === 'classic') {
          this.Cl = this.mobile
            ? { ax: 0.3, ay: 22, sx: 0.32, sy: 22, sr: 0.76, ex: 0.55, d: 4 }
            : { ax: 0.4, ay: 36, sx: 0.125, sy: 58, sr: 0.76, ex: 0.38, d: 5 };
          this.unit = Math.max(90, this.W * this.Cl.sx * 1.6);
          this.hx = this.W * this.Cl.ax;
          this.hy = this.Cl.ay;
        } else {
          this.cx = this.W * 0.5;
          this.R = this.W * (this.mobile ? 0.72 : 0.62);
          this.P = this.W * (this.mobile ? 1.9 : 1.65);
          this.floor = this.H - 34;
          this.horizon = this.H * 0.36;
          this.unit = Math.max(this.mobile ? 90 : 120, this.W * 0.3);
          this.hx = this.cx;
          this.hy = 34;
        }

        this.stage.style.setProperty('--rw-hx', this.hx.toFixed(1) + 'px');
        this.stage.style.setProperty('--rw-hy', this.hy + 'px');
        this.style.setProperty('--rw-ax', ((this.hx / (this.W || 1)) * 100).toFixed(2) + '%');
        this.sim.forEach((s) => { s.w = s.el.offsetWidth || s.w; s.blur = -1; });
        this.heroes.forEach((h) => {
          const m = h.firstElementChild;
          m.style.opacity = '';
          m.style.filter = '';
          m.style.transform = '';
        });
        this.renderAll();
        if (this.zoomed) this.layoutZoom();
      }

      engage() {
        this.engaged = true;
        if (this.playing) this.play(false);
      }

      zoom(open) {
        if (!this.lb || !this.lbStage || open === !!this.zoomed) return;
        const hero = this.front || this.heroes[this.index];
        const src = hero && hero.querySelector('.rw__figure');
        if (!src) return;
        clearTimeout(this._zoomT);
        if (open) {
          this.engage();
          this.clearHot();
          const wrap = document.createElement('div');
          wrap.className = 'rw__lb-model';
          const shadow = hero.querySelector('.rw__morph > .rw__shadow');
          if (shadow) wrap.appendChild(shadow.cloneNode(true));
          const fig = src.cloneNode(true);
          fig.querySelectorAll('[data-rw-zoom]').forEach((x) => x.remove());
          fig.querySelectorAll('[data-rw-pin]').forEach((p) => { p.tabIndex = 0; p.classList.remove('is-hot'); });
          fig.querySelectorAll('img').forEach((im) => im.setAttribute('loading', 'eager'));
          fig.querySelectorAll('img[data-model-image]').forEach(window.decodeRunwayImage);
          wrap.appendChild(fig);
          wrap.style.setProperty('--rw-foot', getComputedStyle(hero).getPropertyValue('--rw-foot').trim() || '0');
          this.lbStage.replaceChildren(wrap);
          this.lbModel = wrap;
          const no = this.index + 1;
          const kicker = this.lb.querySelector('[data-rw-lb-kicker]');
          const name = this.lb.querySelector('[data-rw-lb-name]');
          if (kicker) kicker.textContent = `${this.lb.dataset.word || ''} ${no < 10 ? '0' : ''}${no}`.trim();
          if (name) name.textContent = hero.dataset.name || '';
          this.zoomed = true;
          this.layoutZoom();
          this.classList.add('rw--zoom');
          this.lb.setAttribute('aria-hidden', 'false');
          this.flip(wrap, src, true);
          const close = this.lb.querySelector('[data-rw-zoom-close]');
          close && close.focus({ preventScroll: true });
        } else {
          this.zoomed = false;
          this.clearHot();
          const hadFocus = this.lb.contains(document.activeElement);
          if (this.lbModel) this.flip(this.lbModel, src, false);
          this.classList.remove('rw--zoom');
          this.lb.setAttribute('aria-hidden', 'true');
          this._zoomT = setTimeout(() => {
            if (!this.zoomed) {
              this.lbStage.replaceChildren();
              this.lbModel = null;
            }
          }, 950);
          if (hadFocus) this.stage.focus({ preventScroll: true });
        }
      }

      layoutZoom() {
        const wrap = this.lbModel;
        if (!wrap) return;
        const fig = wrap.querySelector('.rw__figure');
        const ar = parseFloat(fig.style.getPropertyValue('--rw-ar')) || 0.5625;
        const r = this.lbStage.getBoundingClientRect();
        const h = Math.max(160, Math.min(r.height, r.width / ar));
        wrap.style.setProperty('--rw-model-h', Math.round(h) + 'px');
        fig.querySelectorAll('img').forEach((im) => { im.sizes = Math.round(h * ar) + 'px'; });
      }

      flip(wrap, src, opening) {
        if (this.reduce) return;
        const fig = wrap.querySelector('.rw__figure');
        const a = src.getBoundingClientRect();
        const b = fig.getBoundingClientRect();
        if (!a.height || !b.height) return;
        const at = `translate3d(${(a.left - b.left).toFixed(1)}px,${(a.bottom - b.bottom).toFixed(1)}px,0) scale(${(a.height / b.height).toFixed(4)})`;
        wrap.style.transformOrigin = '0 100%';
        if (opening) {
          wrap.style.transition = 'none';
          wrap.style.transform = at;
          void wrap.offsetWidth;
          wrap.style.transition = '';
          wrap.style.transform = '';
        } else {
          wrap.style.transform = at;
        }
      }

      pickerOf(card) {
        return card && (card._pk || card.querySelector('[data-rw-picker]'));
      }

      sheetHost() {
        if (this._host && this._host.isConnected) return this._host;
        const host = document.createElement('div');
        host.className = 'rw-sheet-host';
        const scrim = document.createElement('button');
        scrim.type = 'button';
        scrim.className = 'rw__pick-scrim';
        scrim.tabIndex = -1;
        scrim.setAttribute('aria-hidden', 'true');
        scrim.setAttribute('data-rw-pick-close', '');
        host.appendChild(scrim);
        host.addEventListener('click', (e) => this.onClick(e));
        host.addEventListener('change', (e) => {
          if (e.target.matches('[data-rw-option]')) {
            this.onOptionChange(e.target.closest('[data-rw-picker]'));
            this.engage();
          }
        });
        host.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.closePickers(); });
        document.body.appendChild(host);
        this._host = host;
        return host;
      }

      themeHost(host) {
        const cs = getComputedStyle(this);
        ['--rw-panel', '--rw-text', '--rw-muted', '--rw-line', '--rw-accent', '--rw-on-accent', '--rw-btn-bg', '--rw-btn-fg', '--rw-btn-radius',
          '--rw-pill-radius', '--rw-bar-r', '--rw-thumb-radius', '--rw-pt-size', '--rw-price', '--rw-opt', '--rw-ease', '--rw-ease-sheet', '--rw-ease-spring', '--rw-card']
          .forEach((v) => host.style.setProperty(v, cs.getPropertyValue(v)));
        host.style.fontFamily = cs.fontFamily;
        host.style.color = cs.color;
      }

      dock(pk) {
        if (pk && pk._card && pk.parentElement !== pk._card) pk._card.appendChild(pk);
      }

      openPicker(card, open) {
        const pk = this.pickerOf(card);
        if (!pk) return;
        if (open && this.mobile) {
          this.closePickers(card);
          const host = this.sheetHost();
          this.themeHost(host);
          host.appendChild(pk);
        }
        pk.hidden = !open;
        if (!open) this.dock(pk);
        card.classList.toggle('is-picking', open);
        const btn = card.querySelector('[data-rw-add]');
        btn && btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        this.syncPicking();
      }

      closePickers(except) {
        this.querySelectorAll('[data-rw-card].is-picking').forEach((c) => {
          if (c !== except) this.openPicker(c, false);
        });
        this.syncPicking();
      }

      syncPicking() {
        const host = this._host;
        const on = !!(this.mobile && host && host.querySelector('[data-rw-picker]:not([hidden])'));
        this.classList.toggle('rw--picking', on);
        host && host.classList.toggle('is-open', on);
      }

      setStill(on) {
        if (this.still === on) return;
        this.still = on;
        this.classList.toggle('rw--still', on);
        if (!this.morph) this.renderAll();
      }

      headerHeight() {
        let h = 0;
        document.querySelectorAll('.site-header-group, #site-header').forEach((el) => {
          if (el.contains(this)) return;
          const cs = getComputedStyle(el);
          if (cs.display !== 'none' && cs.position !== 'absolute') h += el.getBoundingClientRect().height;
        });
        return Math.round(h);
      }

      wrapN(v) {
        const N = this.N;
        return ((v % N) + N) % N;
      }

      put(s, x, bottom, sc, o, blur, z) {
        const half = (s.w || 200) * sc * 0.5;
        if (x + half < -4 || x - half > this.W + 4) o = 0;
        const st = s.el.style;
        st.transform = `translate3d(${x.toFixed(2)}px,${(-bottom).toFixed(2)}px,0) translateX(-50%) scale(${sc.toFixed(4)})`;
        st.opacity = o.toFixed(3);
        st.zIndex = String(z);
        st.visibility = o < 0.01 ? 'hidden' : 'visible';
        st.pointerEvents = o < 0.5 ? 'none' : '';
        const bb = Math.round(blur * 10) / 10;
        if (bb !== s.blur) {
          st.filter = bb > 0.05 ? `blur(${bb}px)` : '';
          s.blur = bb;
        }
      }

      placeRing(s) {
        const step = TAU / this.N;
        let phi = ((s.a - this.cur) * step) % TAU;
        if (phi > Math.PI) phi -= TAU;
        if (phi < -Math.PI) phi += TAU;
        const z = this.R * (1 - Math.cos(phi));
        const sl = Math.abs(phi) / step;
        const persp = this.P / (this.P + z);
        const p = persp * (1 + (this.fs - 1) * clamp(1 - sl, 0, 1));
        const x = this.cx + this.R * Math.sin(phi) * persp;
        const feet = this.horizon + (this.floor - this.horizon) * persp;
        let blur = 0;
        if (this.blurOn) blur = sl <= 1 ? 1.8 * sl : Math.min(1.8 + (sl - 1) * 2, 6.5);
        let o = clamp((Math.cos(phi) + 0.55) / 0.3, 0, 1);
        if (this.still && sl < 0.02) o = 0;
        this.put(s, x, this.H - feet, p, o, blur, Math.round(p * 1000));
      }

      placeClassic(s) {
        const C = this.Cl;
        let k = s.x, e = -1;
        if (s.trip) {
          const goal = s.prev, fwd = goal > s.from;
          const u = clamp(Math.abs(s.x - s.from) / (Math.abs(goal - s.from) || 1), 0, 1);
          if (fwd) { if (u < 0.5) e = u * 2 * 1.4; else k = goal + (1 - u) * 2; }
          else { if (u < 0.5) k = s.from + u * 2; else e = (1 - u) * 2 * 1.4; }
        } else if (k < 0) e = Math.min(-k, 1.4);

        let x, b, sc, o, blur = 0, z;
        if (e >= 0) {
          x = this.W * (C.ax - C.ex * e);
          b = C.ay - 22 * e;
          sc = 1 + 0.14 * e;
          o = Math.max(0, 1 - e * 1.05);
          if (this.blurOn) blur = 4 * Math.min(e, 1);
          z = 1100;
        } else {
          x = this.W * (C.ax + C.sx * k);
          b = C.ay + C.sy * k;
          sc = Math.pow(C.sr, k);
          o = k <= C.d - 1 ? 1 - 0.13 * k : Math.max(0, (1 - 0.13 * (C.d - 1)) * (C.d - k));
          if (this.blurOn) blur = Math.min(k * 0.9, 3.2);
          if (this.still && Math.abs(k) < 0.02) o = 0;
          z = 1000 - Math.round(k * 10);
        }
        this.put(s, x, b, sc, o, blur, z);
      }

      renderAll() {
        if (this.mode === 'ring') this.sim.forEach((s) => this.placeRing(s));
        else this.sim.forEach((s) => this.placeClassic(s));
      }

      kick() {
        if (this.raf || !this.visible) return;
        this.last = 0;
        this.raf = requestAnimationFrame(this.step);
      }

      step(t) {
        const dt = this.last ? Math.min(0.034, (t - this.last) / 1000) : 1 / 60;
        this.last = t;
        let busy = false;
        const K = this.K, C = this.C, sub = 3, h = dt / sub;

        if (this.mode === 'ring') {
          if (this.reduce) {
            this.cur = this.target;
            this.vel = 0;
          } else {
            for (let j = 0; j < sub; j++) {
              const acc = -K * (this.cur - this.target) - C * this.vel;
              this.vel += acc * h;
              this.cur += this.vel * h;
            }
          }
          if (Math.abs(this.cur - this.target) > 0.0005 || Math.abs(this.vel) > 0.0005) busy = true;
          else { this.cur = this.target; this.vel = 0; }
          this.renderAll();
        } else {
          const N = this.N;
          for (const s of this.sim) {
            const goal = this.wrapN(s.a - this.target);
            if (Math.abs(goal - s.prev) > N / 2) { s.trip = true; s.from = s.x; }
            s.prev = goal;
            if (this.reduce) {
              s.x = s.g = goal; s.v = 0; s.trip = false;
              this.placeClassic(s);
              continue;
            }
            const tau = this.dragging ? 0.016 : s.trip ? 0.1 : 0.03 + this.lag * Math.min(goal, 4);
            s.g += (goal - s.g) * (1 - Math.exp(-dt / tau));
            for (let j = 0; j < sub; j++) {
              const acc = -K * (s.x - s.g) - C * s.v;
              s.v += acc * h;
              s.x += s.v * h;
            }
            if (s.trip && Math.abs(s.x - goal) < 0.02) s.trip = false;
            if (Math.abs(s.x - goal) > 0.0006 || Math.abs(s.v) > 0.0006 || Math.abs(s.g - goal) > 0.0006) busy = true;
            else { s.x = s.g = goal; s.v = 0; s.trip = false; }
            this.placeClassic(s);
          }
        }

        const moving = busy || this.dragging;
        if (moving) this.setStill(false);
        if (moving && this.visible && !document.hidden) this.raf = requestAnimationFrame(this.step);
        else { this.raf = null; if (!moving) this.setStill(true); }
      }

      onScroll() {}

      mod(i) {
        const n = this.n;
        return ((i % n) + n) % n;
      }

      moveTo(T) {
        this.target = T;
        this.setStill(false);
        this.setIndex(this.mod(Math.round(T)));
      }

      go(i) {
        let d = this.mod(i - this.index);
        if (d > this.n / 2) d -= this.n;
        this.moveTo(Math.round(this.target) + d);
      }

      next() { this.moveTo(Math.round(this.target) + 1); }
      prev() { this.moveTo(Math.round(this.target) - 1); }

      rankOf(s) {
        if (this.mode === 'ring') {
          let k = this.wrapN(s.a - Math.round(this.target));
          if (k > this.N / 2) k -= this.N;
          return k;
        }
        return this.wrapN(s.a - Math.round(this.target));
      }

      replay(el, cls) {
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
      }

      setIndex(i, opts = {}) {
        const changed = i !== this.index || opts.silent;
        const was = this.index;
        this.index = i;
        this.kick();

        this.sim.forEach((s) => {
          const k = this.rankOf(s);
          const near = k !== 0 && Math.abs(k) <= (this.mode === 'ring' ? 2 : 3);
          if (s.hit) {
            s.hit.tabIndex = near ? 0 : -1;
            s.hit.setAttribute('aria-hidden', near ? 'false' : 'true');
          }
          if (near) s.el.removeAttribute('aria-hidden');
          else s.el.setAttribute('aria-hidden', 'true');
        });

        if (!changed) return;
        if (this.zoomed && !opts.silent) this.zoom(false);
        if (this.mobile && !opts.silent) this.closePickers();
        this.style.setProperty('--rw-progress', ((i + 1) / this.n).toFixed(3));

        this.heroes.forEach((h, j) => {
          h.classList.toggle('is-on', j === i);
          h.classList.toggle('was', j === was && j !== i && !opts.silent);
          h.setAttribute('aria-hidden', j === i ? 'false' : 'true');
          const z = h.querySelector('[data-rw-zoom]');
          if (z) z.tabIndex = j === i ? 0 : -1;
          if (!this.lb) h.querySelectorAll('[data-rw-pin]').forEach((p) => { p.tabIndex = j === i ? 0 : -1; });
        });
        this.front = this.heroes[i];
        if (!opts.silent && !this.reduce) this.replay(this.stage, 'is-sweep');

        if (this.liveEl && !opts.silent) this.liveEl.textContent = this.heroes[i].dataset.label || '';
        this.ticks.forEach((t, j) => {
          t.setAttribute('aria-current', j === i ? 'true' : 'false');
          t.classList.toggle('is-past', j < i);
        });
        this.panels.forEach((p, j) => {
          const on = j === i;
          p.hidden = !on;
          p.classList.remove('is-in');
          if (on && !opts.silent) {
            void p.offsetWidth;
            p.classList.add('is-in');
          }
        });
        const active = this.panels[i];
        if (this.piecesEl && active) {
          const tpl = active.querySelector('[data-rw-pieces-text]');
          this.piecesEl.textContent = tpl ? tpl.textContent.trim() : '';
          if (!opts.silent) this.replay(this.piecesEl, 'is-swap');
        }
        this.clearHot();
        this.restartAutoBar();
      }

      hot(n, scroll) {
        this.clearHot();
        const m = this.zoomed ? this.lb : this.front;
        const panel = this.panels[this.index];
        if (!panel) return;
        const pin = m && m.querySelector(`[data-rw-pin="${n}"]`);
        const card = panel.querySelector(`[data-rw-card="${n}"]`);
        pin && pin.classList.add('is-hot');
        if (card) {
          card.classList.add('is-hot');
          if (scroll) this.reveal(card);
        }
      }

      reveal(card) {
        const list = card.parentElement;
        const behavior = this.reduce ? 'auto' : 'smooth';
        if (list.scrollWidth > list.clientWidth + 2) {
          const lr = list.getBoundingClientRect(), cr = card.getBoundingClientRect();
          list.scrollTo({ left: list.scrollLeft + (cr.left - lr.left) - 20, behavior });
        } else if (list.scrollHeight > list.clientHeight + 2 && getComputedStyle(list).overflowY !== 'visible') {
          list.scrollTo({ top: card.offsetTop - list.offsetTop - 12, behavior });
        }
      }

      clearHot() {
        this.querySelectorAll('.is-hot').forEach((el) => el.classList.remove('is-hot'));
      }

      play(on) {
        this.playing = on;
        this.classList.toggle('is-playing', on);
        const btn = this.querySelector('[data-rw-auto]');
        if (btn) btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        this.restartAutoBar();
      }

      schedule() {
        clearTimeout(this.autoTimer);
        if (!this.playing) return;
        this.autoTimer = setTimeout(() => {
          if (this.playing && this.visible && !this.dragging && !document.hidden && !this.panelHover && !this.zoomed && !this.engaged) this.next();
          else this.restartAutoBar();
        }, this.speed);
      }

      restartAutoBar() {
        const t = this.ticks[this.index];
        this.ticks.forEach((x) => x.classList.remove('is-run'));
        if (this.playing && t) {
          void t.offsetWidth;
          t.classList.add('is-run');
        }
        this.schedule();
      }

      initCursor() {
        const c = this.querySelector('[data-rw-cursor]');
        if (!c) return;
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          c.remove();
          return;
        }
        this.classList.add('rw--cursor');
        const st = this._cursor = { x: 0, y: 0, tx: 0, ty: 0, raf: null };
        const loop = () => {
          const k = this.reduce ? 1 : 0.18;
          st.x += (st.tx - st.x) * k;
          st.y += (st.ty - st.y) * k;
          c.style.transform = `translate3d(${st.x.toFixed(1)}px,${st.y.toFixed(1)}px,0)`;
          st.raf = Math.abs(st.tx - st.x) + Math.abs(st.ty - st.y) > 0.2 ? requestAnimationFrame(loop) : null;
        };
        this.stage.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = this.stage.getBoundingClientRect();
          st.tx = e.clientX - r.left;
          st.ty = e.clientY - r.top;
          if (!c.classList.contains('is-on')) {
            st.x = st.tx;
            st.y = st.ty;
            c.classList.add('is-on');
          }
          const view = !this.dragging && !!e.target.closest('.rw__zoom');
          c.classList.toggle('is-view', view);
          c.classList.toggle('is-link', !this.dragging && !view && !!e.target.closest('.rw__pin, .rw__hit'));
          if (!st.raf) st.raf = requestAnimationFrame(loop);
        });
        this.stage.addEventListener('pointerleave', () => c.classList.remove('is-on', 'is-link', 'is-view'));
      }

      bind() {
        let rt;
        this._onResize = () => { clearTimeout(rt); rt = setTimeout(() => this.measure(), 120); };
        window.addEventListener('resize', this._onResize);
        this.ro = new ResizeObserver(() => this.measure());
        this.ro.observe(this.stage);

        this._onVis = () => { if (!document.hidden) this.kick(); };
        document.addEventListener('visibilitychange', this._onVis);
        if (this._bound) return;
        this._bound = true;

        this.addEventListener('click', (e) => this.onClick(e));
        this.addEventListener('change', (e) => {
          if (e.target.matches('[data-rw-option]')) this.onOptionChange(e.target.closest('[data-rw-picker]'));
        });
        this.addEventListener('keydown', (e) => {
          if (e.key !== 'Escape') return;
          if (this.classList.contains('rw--picking')) {
            const c = this.querySelector('[data-rw-card].is-picking');
            this.closePickers();
            const b = c && c.querySelector('[data-rw-add]');
            b && b.focus({ preventScroll: true });
          } else if (this.zoomed) this.zoom(false);
        });

        this.addEventListener('pointerover', (e) => {
          if (e.pointerType !== 'mouse') return;
          const card = e.target.closest('[data-rw-card]');
          if (card && this.contains(card)) this.hot(card.dataset.rwCard, false);
        });
        this.addEventListener('pointerout', (e) => {
          const card = e.target.closest('[data-rw-card]');
          if (card && !card.contains(e.relatedTarget)) this.clearHot();
        });

        this.stage.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); this.next(); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); this.prev(); }
        });

        const panelBox = this.querySelector('.rw__panel');
        if (panelBox) {
          panelBox.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') this.panelHover = true; });
          panelBox.addEventListener('pointerleave', (e) => {
            if (e.pointerType === 'mouse') {
              this.panelHover = false;
              this.restartAutoBar();
            }
          });
          panelBox.addEventListener('click', (e) => { if (e.target.closest('button, a, input, select, label')) this.engage(); });
          panelBox.addEventListener('change', () => this.engage());
        }

        let acc = 0, lock = 0;
        this.stage.addEventListener('wheel', (e) => {
          if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
          e.preventDefault();
          const now = performance.now();
          if (now < lock) return;
          acc += e.deltaX;
          if (Math.abs(acc) > 45) {
            acc > 0 ? this.next() : this.prev();
            acc = 0;
            lock = now + 520;
          }
        }, { passive: false });

        this.stage.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          this.drag = { x: e.clientX, y: e.clientY, t: this.target, id: e.pointerId, samples: [{ x: e.clientX, time: e.timeStamp }] };
        });
        this.stage.addEventListener('pointermove', (e) => {
          const d = this.drag;
          if (!d || e.pointerId !== d.id) return;
          if (e.pointerType === 'mouse' && !(e.buttons & 1)) { end(e); return; }
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (!this.dragging) {
            if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.2) {
              this.dragging = true;
              this.classList.add('is-dragging');
              try { this.stage.setPointerCapture(e.pointerId); } catch (_) {}
            } else if (Math.abs(dy) > 10) {
              this.drag = null;
              return;
            } else return;
          }
          d.samples.push({ x: e.clientX, time: e.timeStamp });
          if (d.samples.length > 6) d.samples.shift();
          d.dx = dx;
          this.target = d.t - dx / this.unit;
          this.kick();
        });

        const end = (e) => {
          const d = this.drag;
          if (!d || (e.pointerId !== undefined && e.pointerId !== d.id)) return;
          this.drag = null;
          if (!this.dragging) return;
          this.dragging = false;
          this.classList.remove('is-dragging');
          this.suppress = true;
          setTimeout(() => { this.suppress = false; }, 60);
          const a = d.samples[0], z = d.samples[d.samples.length - 1];
          const vx = z.time > a.time ? (z.x - a.x) / (z.time - a.time) : 0;
          const sign = -1;
          const from = Math.round(d.t);
          if (this.mobile) {
            if (Math.abs(d.dx || 0) > 30 || Math.abs(vx) > 0.3) this.moveTo(from + sign * ((d.dx || vx) > 0 ? 1 : -1));
            else this.moveTo(from);
            return;
          }
          let i = Math.round(this.target + (sign * vx * 160) / this.unit);
          if (i === from && Math.abs(vx) > 0.3) i += sign * (vx > 0 ? 1 : -1);
          i = clamp(i, from - 2, from + 2);
          this.moveTo(i);
        };
        this.stage.addEventListener('pointerup', end);
        this.stage.addEventListener('pointercancel', end);
        this.stage.addEventListener('click', (e) => {
          if (this.suppress) {
            e.preventDefault();
            e.stopPropagation();
          }
        }, true);

        this.initCursor();
      }

      onClick(e) {
        const t = e.target;
        let el;
        if ((el = t.closest('[data-qv-open]'))) {
          e.preventDefault();
          openQuickView(el.dataset.qvOpen);
          return;
        }
        if ((el = t.closest('[data-rw-pick-close]'))) return this.closePickers();
        if ((el = t.closest('[data-rw-zoom-close]'))) return this.zoom(false);
        if (this.lb && (t === this.lb || t === this.lbStage)) return this.zoom(false);
        if ((el = t.closest('[data-rw-zoom]'))) return this.zoom(true);
        if ((el = t.closest('[data-rw-next]'))) return this.next();
        if ((el = t.closest('[data-rw-prev]'))) return this.prev();
        if ((el = t.closest('[data-rw-tick]'))) return this.go(parseInt(el.dataset.rwTick, 10));
        if ((el = t.closest('[data-rw-auto]'))) {
          if (!this.playing) this.engaged = false;
          return this.play(!this.playing);
        }
        if ((el = t.closest('[data-rw-pin]'))) {
          this.engage();
          return this.hot(el.dataset.rwPin, true);
        }
        if ((el = t.closest('[data-rw-go]'))) {
          const s = this.sim.find((x) => x.el.contains(el));
          const k = s ? this.rankOf(s) : 0;
          if (k && Math.abs(k) < this.N / 2) this.moveTo(Math.round(this.target) + k);
          else if (!k) this.zoom(true);
          return;
        }
        if ((el = t.closest('[data-rw-confirm]'))) {
          const pk = el.closest('[data-rw-picker]');
          return this.onConfirm((pk && pk._card) || el.closest('[data-rw-card]'));
        }
        if ((el = t.closest('[data-rw-add]'))) return this.onAdd(el.closest('[data-rw-card]'));
        if ((el = t.closest('[data-rw-all]'))) return this.addFullLook(el.closest('[data-rw-panel]'), el);
      }

      initPickers() {
        this.querySelectorAll('[data-rw-picker]').forEach((pk) => {
          try { pk._variants = JSON.parse(pk.querySelector('[data-rw-variants]').textContent); } catch (_) { pk._variants = []; }
          pk._card = pk.closest('[data-rw-card]');
          if (pk._card) pk._card._pk = pk;
          this.onOptionChange(pk, true);
        });
      }

      selected(pk) {
        const groups = {};
        pk.querySelectorAll('[data-rw-option]').forEach((inp) => {
          const g = inp.dataset.rwOption;
          if (inp.checked) groups[g] = inp.value;
        });
        return Object.keys(groups).sort().map((k) => groups[k]);
      }

      onOptionChange(pk, initial) {
        if (!pk) return;
        const card = pk._card || pk.closest('[data-rw-card]');
        const sel = this.selected(pk);
        const vs = pk._variants || [];
        const match = vs.find((v) => v.o.every((o, i) => o === sel[i]));
        const btn = pk.querySelector('[data-rw-confirm]');
        const ok = !!(match && match.a);
        if (btn) btn.disabled = !ok;
        card.dataset.selected = ok ? match.id : '';
        if (!initial) card.dataset.touched = '1';
      }

      msg(panel, text) {
        const m = panel && panel.querySelector('[data-rw-msg]');
        if (m) m.textContent = text || '';
      }

      buzz() {
        if (!this.mobile || this.reduce || typeof navigator.vibrate !== 'function') return;
        try { navigator.vibrate(12); } catch (_) {}
      }

      async cartAdd(items, opts = {}) {
        await window.RunwayBag.add(items, opts);
        return { items };
      }

      onAdd(card) {
        if (!card || card.classList.contains('is-added') || card.classList.contains('is-loading')) return;
        const pk = this.pickerOf(card);
        if (!pk) return;
        const open = pk.hidden;
        this.openPicker(card, open);
        if (open) {
          const first = pk.querySelector('input:checked');
          first && first.focus({ preventScroll: true });
          if (!this.mobile) this.reveal(card);
        }
      }

      onConfirm(card) {
        if (!card || !card.dataset.selected) return;
        card.dataset.touched = '1';
        this.addCard(card, card.dataset.selected);
      }

      async addCard(card, id) {
        const panel = card.closest('[data-rw-panel]');
        card.classList.add('is-loading');
        this.msg(panel, '');
        try {
          await this.cartAdd([{ id: Number(id), quantity: 1 }]);
          this.markAdded(card);
          this.buzz();
          this.checkComplete(panel);
        } catch (err) {
          card.classList.remove('is-loading');
          this.msg(panel, err.message);
        }
      }

      markAdded(card) {
        card.classList.remove('is-loading', 'is-picking');
        card.classList.add('is-added');
        const pk = this.pickerOf(card);
        if (pk) {
          pk.hidden = true;
          this.dock(pk);
        }
        const btn = card.querySelector('[data-rw-add]');
        if (btn) {
          btn.setAttribute('aria-label', btn.dataset.addedLabel || btn.getAttribute('aria-label'));
          btn.removeAttribute('aria-expanded');
        }
        this.syncPicking();
      }

      async addFullLook(panel, btn) {
        if (!panel) return;
        const cta = btn || panel.querySelector('[data-rw-all]');
        if (panel.classList.contains('is-complete') || (cta && cta.classList.contains('is-loading'))) return;
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]')).filter((c) => !c.classList.contains('is-added'));
        const items = [], ready = [], pending = [];
        cards.forEach((c) => {
          const id = c.dataset.touched ? c.dataset.selected : '';
          if (id) {
            items.push({ id: Number(id), quantity: 1 });
            ready.push(c);
          } else {
            pending.push(c);
          }
        });
        this.msg(panel, '');
        if (items.length) {
          cta && cta.classList.add('is-loading');
          ready.forEach((c) => c.classList.add('is-loading'));
          try {
            await this.cartAdd(items, { bundle: pending.length === 0 });
            ready.forEach((c) => this.markAdded(c));
            this.buzz();
          } catch (err) {
            ready.forEach((c) => c.classList.remove('is-loading'));
            this.msg(panel, err.message);
          }
          cta && cta.classList.remove('is-loading');
        }
        if (pending.length) {
          (this.mobile ? pending.slice(0, 1) : pending).forEach((c) => this.openPicker(c, true));
          this.msg(panel, (this.dataset.msgChoose || 'Pick a fit for: [items]').replace('[items]', pending.map((c) => c.dataset.title).join(', ')));
          this.reveal(pending[0]);
        }
        this.checkComplete(panel);
      }

      checkComplete(panel) {
        if (!panel) return;
        const cards = Array.from(panel.querySelectorAll('[data-rw-card]'));
        if (cards.length < 2 || !cards.every((c) => c.classList.contains('is-added'))) return;
        panel.classList.add('is-complete');
        this.msg(panel, '');
      }
    }

    customElements.define('runway-section', RunwaySection);
    window.RunwayNative = document.querySelector('runway-section');
  })();

  // 4. Section 2: Interactive Horizontal Couture Filmstrip (Drag + Controls + Scroll Glide)
  const filmstripSection = document.getElementById('filmstrip');
  const filmstripViewport = document.getElementById('filmstrip-viewport');
  const filmstripTrack = document.getElementById('filmstrip-track');
  const filmstripBgWord = document.getElementById('filmstrip-bg-word');
  const filmstripPrev = document.getElementById('filmstrip-prev');
  const filmstripNext = document.getElementById('filmstrip-next');
  const filmstripCounter = document.getElementById('filmstrip-counter');
  const filmstripProgress = document.getElementById('filmstrip-progress');
  const filmstripThumb = document.getElementById('filmstrip-thumb');

  let filmManualX = 0;
  let filmScrollX = 0;
  let filmCurX = 0;
  let filmTargetX = 0;
  let filmSkew = 0;
  let filmAnimId = null;
  let filmSuppressClickUntil = 0;

  function filmMaxShift() {
    return Math.max(0, filmstripTrack.scrollWidth - window.innerWidth + 48);
  }

  function updateFilmUI(x, maxShift) {
    const p = maxShift > 0 ? Math.max(0, Math.min(1, x / maxShift)) : 0;
    if (filmstripThumb) filmstripThumb.style.left = `${(p * 64).toFixed(2)}%`;
    if (filmstripProgress) filmstripProgress.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    if (filmstripCounter) {
      const idx = Math.min(LOOKS.length, Math.max(1, Math.round(p * (LOOKS.length - 1)) + 1));
      filmstripCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(LOOKS.length).padStart(2, '0')}`;
    }
  }

  function stepFilmLoop() {
    filmAnimId = null;
    const vw = window.innerWidth;
    if (vw <= 960) return;

    const maxShift = filmMaxShift();
    filmManualX = Math.max(-filmScrollX, Math.min(maxShift - filmScrollX, filmManualX));
    filmTargetX = Math.max(0, Math.min(maxShift, filmScrollX + filmManualX));
    const prevX = filmCurX;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    filmCurX = reduced ? filmTargetX : filmCurX + (filmTargetX - filmCurX) * 0.14;

    if (Math.abs(filmTargetX - filmCurX) < 0.35) {
      filmCurX = filmTargetX;
    }

    const dx = filmCurX - prevX;
    if (reduced) {
      filmSkew = 0;
      filmstripTrack.style.transform = `translate3d(${(-filmCurX).toFixed(1)}px, 0, 0)`;
    } else {
      const tgtSkew = Math.max(-4.5, Math.min(4.5, -dx * 0.14));
      filmSkew += (tgtSkew - filmSkew) * 0.3;
      if (Math.abs(filmSkew) < 0.05) filmSkew = 0;
      filmstripTrack.style.transform = `translate3d(${(-filmCurX).toFixed(1)}px, 0, 0) skewX(${filmSkew.toFixed(2)}deg)`;
    }

    const p = maxShift > 0 ? filmCurX / maxShift : 0;
    filmstripBgWord.style.setProperty('--bg-word-x', `${(-p * 280).toFixed(1)}px`);
    updateFilmUI(filmCurX, maxShift);

    if (Math.abs(filmTargetX - filmCurX) >= 0.35 || Math.abs(filmSkew) >= 0.05) {
      filmAnimId = requestAnimationFrame(stepFilmLoop);
    }
  }

  function kickFilmLoop() {
    if (filmAnimId === null) filmAnimId = requestAnimationFrame(stepFilmLoop);
  }

  function renderFilmstrip() {
    filmstripTrack.innerHTML = LOOKS.map((look, i) => {
      const mainDress = look.items[0];
      return `
        <article class="film-card">
          <div class="film-card-stage" style="background: linear-gradient(180deg, ${look.bg}14 0%, ${look.bg}06 100%);">
            <img src="${look.img640}" alt="${look.name}" draggable="false" loading="lazy">
          </div>
          <div class="film-card-body">
            <div class="film-card-top">
              <h3>${look.name}</h3>
              <span class="film-card-price tabular-val" data-price-ngn="${mainDress.priceNGN}">${formatMoney(mainDress.priceNGN)}</span>
            </div>
            <p class="film-card-fabric">${look.subtitle}</p>
            <div class="film-card-actions">
              <button type="button" class="film-btn is-solid" data-jump-runway="${i}">Try on runway</button>
              <button type="button" class="film-btn" data-qv-open="${mainDress.id}">Details</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    filmstripTrack.querySelectorAll('[data-jump-runway]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (performance.now() < filmSuppressClickUntil) return;
        const idx = Number(btn.dataset.jumpRunway);
        if (window.RunwayNative) window.RunwayNative.go(idx);
        document.getElementById('runway').scrollIntoView({ behavior: 'smooth' });
      });
    });

    filmstripTrack.querySelectorAll('[data-qv-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (performance.now() < filmSuppressClickUntil) return;
        openQuickView(btn.dataset.qvOpen);
      });
    });
  }

  function shiftFilmstripBy(deltaPx) {
    if (window.innerWidth <= 960) {
      filmstripTrack.scrollBy({ left: deltaPx, behavior: 'smooth' });
      return;
    }
    const maxShift = filmMaxShift();
    filmManualX = Math.max(-filmScrollX, Math.min(maxShift - filmScrollX, filmManualX + deltaPx));
    kickFilmLoop();
  }

  filmstripPrev.addEventListener('click', () => shiftFilmstripBy(-340));
  filmstripNext.addEventListener('click', () => shiftFilmstripBy(340));

  if (filmstripProgress) {
    filmstripProgress.addEventListener('click', (e) => {
      const rect = filmstripProgress.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / Math.max(1, rect.width)));
      if (window.innerWidth <= 960) {
        const ms = Math.max(0, filmstripTrack.scrollWidth - filmstripTrack.clientWidth);
        filmstripTrack.scrollTo({ left: frac * ms, behavior: 'smooth' });
      } else {
        const maxShift = filmMaxShift();
        filmManualX = frac * maxShift - filmScrollX;
        kickFilmLoop();
      }
    });
  }

  let filmDrag = null;
  filmstripViewport.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 960 || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.target.closest('button')) return;
    filmDrag = { x: e.clientX, startManual: filmManualX, moved: false, lx: e.clientX, v: 0, tm: performance.now() };
  });

  window.addEventListener('pointermove', (e) => {
    if (!filmDrag) return;
    const dx = e.clientX - filmDrag.x;
    if (!filmDrag.moved && Math.abs(dx) > 6) {
      filmDrag.moved = true;
      filmstripViewport.classList.add('is-dragging');
    }
    if (filmDrag.moved) {
      const now = performance.now();
      filmDrag.v = (e.clientX - filmDrag.lx) / Math.max(1, now - filmDrag.tm);
      filmDrag.lx = e.clientX;
      filmDrag.tm = now;
      const maxShift = filmMaxShift();
      filmManualX = Math.max(-filmScrollX, Math.min(maxShift - filmScrollX, filmDrag.startManual - dx * 1.15));
      kickFilmLoop();
    }
  });

  window.addEventListener('pointerup', () => {
    if (!filmDrag) return;
    if (filmDrag.moved) {
      const maxShift = filmMaxShift();
      filmManualX = Math.max(-filmScrollX, Math.min(maxShift - filmScrollX, filmManualX - filmDrag.v * 220));
      filmSuppressClickUntil = performance.now() + 90;
      kickFilmLoop();
    }
    filmDrag = null;
    filmstripViewport.classList.remove('is-dragging');
  });

  filmstripSection.addEventListener('wheel', (e) => {
    if (window.innerWidth <= 960) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      e.preventDefault();
      shiftFilmstripBy(e.deltaX * 0.9);
    }
  }, { passive: false });

  filmstripTrack.addEventListener('scroll', () => {
    if (window.innerWidth <= 960) {
      const ms = Math.max(0, filmstripTrack.scrollWidth - filmstripTrack.clientWidth);
      updateFilmUI(filmstripTrack.scrollLeft, ms);
    }
  }, { passive: true });

  // 5. Section 3: Ripe 17-Point Smoothstep Chromatic Couture Wipe
  const chromStage = document.getElementById('chromatic-stage');
  const chromTabsWrap = document.getElementById('chrom-tabs');
  const chromDeckA = document.getElementById('chrom-deck-a');
  const chromDeckB = document.getElementById('chrom-deck-b');
  const chromNote = document.getElementById('chrom-note');

  chromTabsWrap.innerHTML = LOOKS.map((look, i) => `
    <button type="button" class="chrom-tab ${i === 0 ? 'is-active' : ''}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-chrom="${i}">${look.name}</button>
  `).join('');
  const chromTabs = Array.from(chromTabsWrap.querySelectorAll('.chrom-tab'));

  function buildChromSlideHTML(look) {
    const fontPx = Math.max(48, Math.min(window.innerWidth * 0.145, 200));
    return `
      <p class="chrom-bg-word" style="font-size:${fontPx}px">${look.word}</p>
      <figure class="chrom-frag frag-1"><img src="${look.items[0].img}" alt="" decoding="async"></figure>
      <figure class="chrom-frag frag-2"><img src="${look.items[1].img}" alt="" decoding="async"></figure>
      <figure class="chrom-frag frag-3"><img src="${look.items[2].img}" alt="" decoding="async"></figure>
      <figure class="chrom-hero-plate"><img src="${look.img1080}" alt="${look.name} couture silhouette" decoding="async"></figure>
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

  function applyDeckPalette(deckEl, look) {
    deckEl.style.backgroundColor = look.bg;
    deckEl.style.color = look.ink;
  }

  let chromRaf = null;

  function setChromatic(nextIdx, dir = 1) {
    if (nextIdx === state.chromIdx) return;

    if (chromRaf !== null) {
      cancelAnimationFrame(chromRaf);
      chromRaf = null;
      const currentLook = LOOKS[state.chromIdx];
      chromDeckA.innerHTML = buildChromSlideHTML(currentLook);
      applyDeckPalette(chromDeckA, currentLook);
      chromDeckA.style.clipPath = '';
      chromDeckB.style.opacity = '0';
      chromDeckB.innerHTML = '';
    }

    const targetLook = LOOKS[nextIdx];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    state.chromIdx = nextIdx;
    applyChromTheme(targetLook);

    if (reduced) {
      chromDeckA.innerHTML = buildChromSlideHTML(targetLook);
      applyDeckPalette(chromDeckA, targetLook);
      chromDeckA.style.clipPath = '';
      return;
    }

    chromDeckB.innerHTML = buildChromSlideHTML(targetLook);
    applyDeckPalette(chromDeckB, targetLook);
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

      chromDeckA.style.clipPath = dir >= 0
        ? `inset(0 ${cutPct}% 0 0)`
        : `inset(0 0 0 ${cutPct}%)`;

      const outShift = (-dir * 14 * frac).toFixed(2);
      if (outHero) outHero.style.transform = `translate3d(${outShift}%, 0, 0)`;
      if (outWord) outWord.style.transform = `translate3d(${(-dir * 22 * frac).toFixed(2)}%, 0, 0)`;

      const rem = Math.max(0, Math.min(1, (0.92 - t) / 0.42));
      const sq = rem * rem;
      if (inWord) inWord.style.transform = `translate3d(${(dir * 40 * sq).toFixed(2)}%, 0, 0)`;
      if (inHero) inHero.style.transform = `translate3d(${(dir * 15 * sq).toFixed(2)}%, 0, 0)`;
      inFrags.forEach((f) => {
        f.style.transform = `translate3d(${(dir * 55 * sq).toFixed(2)}%, 0, 0)`;
      });

      if (t < 1) {
        chromRaf = requestAnimationFrame(step);
      } else {
        chromDeckA.innerHTML = buildChromSlideHTML(targetLook);
        applyDeckPalette(chromDeckA, targetLook);
        chromDeckA.style.clipPath = '';
        chromDeckB.style.opacity = '0';
        chromDeckB.innerHTML = '';
        chromRaf = null;
      }
    }
    chromRaf = requestAnimationFrame(step);
  }

  chromDeckA.innerHTML = buildChromSlideHTML(LOOKS[0]);
  applyDeckPalette(chromDeckA, LOOKS[0]);
  applyChromTheme(LOOKS[0]);

  const warmChromAssets = () => {
    LOOKS.forEach((look) => {
      const heroPre = new Image();
      heroPre.src = look.img1080;
      look.items.forEach((item) => {
        const itemPre = new Image();
        itemPre.src = item.img;
      });
    });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(warmChromAssets, { timeout: 1500 });
  else setTimeout(warmChromAssets, 600);

  chromTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.chrom);
      setChromatic(idx, idx > state.chromIdx ? 1 : -1);
    });
  });

  document.getElementById('chrom-prev').addEventListener('click', () => {
    setChromatic((state.chromIdx - 1 + LOOKS.length) % LOOKS.length, -1);
  });
  document.getElementById('chrom-next').addEventListener('click', () => {
    setChromatic((state.chromIdx + 1) % LOOKS.length, 1);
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
      if (dx < 0) setChromatic((state.chromIdx + 1) % LOOKS.length, 1);
      else setChromatic((state.chromIdx - 1 + LOOKS.length) % LOOKS.length, -1);
    }
  });

  // 6. Section 4: The Atelier Rail (20 Hanging Dresses + Curved Gold Rail + Hanging Quick-View)
  const railSection = document.getElementById('rail');
  const railStage = document.getElementById('rail-stage');
  const railZone = document.getElementById('rail-zone');
  const railItemsEl = document.getElementById('rail-items');
  const railSvg = document.getElementById('rail-svg');
  const railMainPath = document.getElementById('rail-main');
  const railHiPath = document.getElementById('rail-hi');
  const railShadowPath = document.getElementById('rail-shadow');
  const railFootLeft = document.getElementById('rail-foot-left');
  const railHintEl = document.getElementById('rail-hint');
  const railLNameEl = document.getElementById('rail-l-name');
  const railLPriceEl = document.getElementById('rail-l-price');
  const railProgressEl = document.getElementById('rail-progress');
  const railThumbEl = document.getElementById('rail-thumb');
  const railQvEl = document.getElementById('rail-qv');
  const railQvImg = document.getElementById('rail-qv-img');
  const railQvRod = document.getElementById('rail-qv-rod');
  const railQvInfo = document.querySelector('.rail-qv-info');

  const RAIL_SHEETS = {
    side: './assets/rail-sheet-side.webp',
    front: './assets/rail-sheet-front.webp',
    back: './assets/rail-sheet-back.webp'
  };
  const RAIL_SW = 1360;
  const RAIL_CELL = 340;
  const RAIL_LOADED = {};
  for (const v in RAIL_SHEETS) {
    RAIL_LOADED[v] = new Promise((res) => {
      const im = new Image();
      im.onload = im.onerror = () => (im.decode ? im.decode().catch(() => {}) : Promise.resolve()).then(res);
      im.src = RAIL_SHEETS[v];
    });
  }

  const RAIL_ORDER = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 4, 6, 1, 3, 5, 7, 0, 3, 5, 2];
  const RAIL_TILT = RAIL_ORDER.map((_, i) => [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5][i % 10]);

  function railItemFor(k) {
    const id = RAIL_DRESS_IDS[k];
    return ALL_ITEMS.find((x) => x.id === id) || ALL_ITEMS[0];
  }

  function railCrop(view, k) {
    const [y, h, hx] = RAIL_BOX[view][k];
    return { x: hx - RAIL_CELL / 2, y, w: RAIL_CELL, h: h + 6 };
  }

  function paintRailFace(el, view, k, s) {
    const c = railCrop(view, k);
    el.style.width = `${c.w * s}px`;
    el.style.height = `${c.h * s}px`;
    el.style.left = `${(-c.w / 2) * s}px`;
    el.style.backgroundImage = `url("${RAIL_SHEETS[view]}")`;
    el.style.backgroundSize = `${RAIL_SW * s}px auto`;
    el.style.backgroundPosition = `${-c.x * s}px ${-c.y * s}px`;
    return c;
  }

  const railPieces = RAIL_ORDER.map((k, i) => {
    const dress = railItemFor(k);
    const g = document.createElement('div');
    g.className = 'rail-g';
    g.innerHTML = `<div class="rail-drop"><div class="rail-sway"><div class="rail-lift"><div class="rail-face side"></div><div class="rail-face front"></div><div class="rail-tag tabular-val">${formatMoney(dress.priceNGN)}</div></div></div></div><div class="rail-shadow"></div><button type="button" class="rail-hit" aria-label="${dress.name}, ${formatMoney(dress.priceNGN)}"></button>`;
    railItemsEl.appendChild(g);
    return {
      k,
      i,
      dress,
      el: g,
      drop: g.firstChild,
      sway: g.querySelector('.rail-sway'),
      side: g.querySelector('.rail-face.side'),
      front: g.querySelector('.rail-face.front'),
      tag: g.querySelector('.rail-tag'),
      shadow: g.querySelector('.rail-shadow'),
      hit: g.querySelector('.rail-hit'),
      off: 0,
      a: 0,
      av: 0,
      len: 0
    };
  });

  let railU = 1;
  let railCfg = { top: 205, sag: 72, gap: 121, gs: 0.455, start: 113 };
  let railCur = 0;
  let railTarget = 0;
  let railVel = 0;
  let railMaxS = 0;
  let railHov = -1;
  let railLastW = 0;
  let railQvIdx = -1;
  let railQvToken = 0;
  let railLoadingAdd = false;
  let railVisible = false;
  let railStartedIntro = false;

  const railClamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function readRailCfg() {
    const cs = getComputedStyle(railSection);
    const num = (v, fallback) => {
      const n = parseFloat(cs.getPropertyValue(v));
      return Number.isFinite(n) ? n : fallback;
    };
    railCfg = {
      top: num('--rail-top', 205),
      sag: num('--rail-sag', 72),
      gap: num('--rail-gap', 121),
      gs: num('--rail-gs', 0.455),
      start: num('--rail-start', 113)
    };
  }

  function railY(x, W) {
    const t = (x - W / 2) / (W / 2);
    return railCfg.top * railU + railCfg.sag * railU * (1 - t * t) - railZone.offsetTop;
  }

  function drawRailCurve() {
    const W = railStage.clientWidth;
    if (!(W > 0) || !(railU > 0)) return;
    const y0 = railY(0, W);
    const yc = 2 * railY(W / 2, W) - y0;
    const dd = `M0 ${y0} Q${W / 2} ${yc} ${W} ${y0}`;
    railSvg.setAttribute('height', String(Math.max(10, yc + 20)));
    railMainPath.setAttribute('d', dd);
    railMainPath.setAttribute('stroke-width', String(5.2 * railU));
    railHiPath.setAttribute('d', `M0 ${y0 - 1.3 * railU} Q${W / 2} ${yc - 1.3 * railU} ${W} ${y0 - 1.3 * railU}`);
    railHiPath.setAttribute('stroke-width', String(1.1 * railU));
    railShadowPath.setAttribute('d', `M0 ${y0 + 4 * railU} Q${W / 2} ${yc + 4 * railU} ${W} ${y0 + 4 * railU}`);
    railShadowPath.setAttribute('stroke-width', String(3 * railU));
  }

  function railBounds() {
    const W = railStage.clientWidth;
    const span = railCfg.start * railU * 2 + (railPieces.length - 1) * railCfg.gap * railU;
    railMaxS = Math.max(0, span - W);
  }

  function railLayout() {
    const w = railStage.clientWidth || window.innerWidth;
    const h = railStage.clientHeight || window.innerHeight;
    if (!(w > 0 && h > 0)) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    railU = vw <= 820 ? Math.min(vw / 390, vh / 780) : Math.min(w / 1440, h / 820);
    railSection.style.setProperty('--ru', `${railU}px`);
    railQvEl.style.setProperty('--ru', `${railU}px`);
    readRailCfg();
    const s = railCfg.gs * railU;
    railPieces.forEach((o, i) => {
      const c = paintRailFace(o.side, 'side', o.k, s);
      paintRailFace(o.front, 'front', o.k, s);
      o.len = c.h * s;
      o.tag.style.left = `${(-10 * railU * railCfg.gs) / 0.455}px`;
      o.tag.style.top = `${(52 * railU * railCfg.gs) / 0.455}px`;
      o.tag.style.transform = `rotate(${RAIL_TILT[i]}deg)`;
      o.hit.style.left = `${(-railCfg.gap / 2) * railU}px`;
      o.hit.style.width = `${railCfg.gap * railU}px`;
      o.hit.style.height = `${o.len}px`;
      o.shadow.style.width = `${(110 * railU * railCfg.gs) / 0.48}px`;
      o.shadow.style.left = `${(-55 * railU * railCfg.gs) / 0.48}px`;
      o.shadow.style.top = `${o.len + 4 * railU}px`;
    });
    drawRailCurve();
    railBounds();
  }

  function syncRailCurrency() {
    railPieces.forEach((o) => {
      const priceText = formatMoney(o.dress.priceNGN);
      o.tag.textContent = priceText;
      o.hit.setAttribute('aria-label', `${o.dress.name}, ${priceText}`);
    });
    if (railHov >= 0) {
      railLPriceEl.textContent = formatMoney(railPieces[railHov].dress.priceNGN);
    }
    if (railQvIdx >= 0) {
      document.getElementById('rail-qv-price').textContent = formatMoney(railPieces[railQvIdx].dress.priceNGN);
    }
  }

  let railLastFrame = performance.now();
  function railFrame(now) {
    if (!railVisible && railQvIdx < 0) {
      railLastFrame = now;
      requestAnimationFrame(railFrame);
      return;
    }
    const dt = Math.min(3, (now - railLastFrame) / 16.667);
    railLastFrame = now;
    const W = railStage.clientWidth;
    if (W !== railLastW && W > 0) {
      railLastW = W;
      drawRailCurve();
      railBounds();
    }
    railTarget = railClamp(railTarget, 0, railMaxS);
    const prev = railCur;
    railCur += (railTarget - railCur) * (1 - Math.pow(1 - 0.085, dt));
    railVel = (railCur - prev) / Math.max(0.001, dt);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    railPieces.forEach((o, i) => {
      const d = railHov < 0 ? 0 : i - railHov;
      const ad = Math.abs(d);
      const offT = railHov < 0 || d === 0
        ? 0
        : (Math.sign(d) * [0, 50, 24, 9, 0][Math.min(ad, 4)] * railU * railCfg.gs) / 0.48;
      o.off += (offT - o.off) * (1 - Math.pow(1 - 0.16, dt));
      const x = railCfg.start * railU + i * railCfg.gap * railU - railCur + o.off;
      const y = railY(x, W) - 3 * railU;
      o.el.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (!reduced) {
        const at = railClamp(-railVel * 0.22, -7, 7);
        o.av += (at - o.a) * 0.05 * dt;
        o.av *= Math.pow(0.88, dt);
        o.a += o.av * dt;
        o.sway.style.transform = `rotate(${o.a.toFixed(3)}deg)`;
      } else {
        o.sway.style.transform = '';
      }
    });

    const p = railMaxS > 0 ? railCur / railMaxS : 0;
    railThumbEl.style.left = `${(p * 42).toFixed(2)}%`;
    requestAnimationFrame(railFrame);
  }

  function setRailHover(i) {
    if (railHov === i) return;
    if (railHov >= 0) railPieces[railHov].el.classList.remove('hov');
    railHov = i;
    if (i >= 0) {
      railPieces[i].el.classList.add('hov');
      railLNameEl.textContent = railPieces[i].dress.name;
      railLPriceEl.textContent = formatMoney(railPieces[i].dress.priceNGN);
      railFootLeft.classList.add('on');
    } else {
      railFootLeft.classList.remove('on');
    }
  }

  // Rail scroll, drag, fling & arrow navigation
  railZone.addEventListener('wheel', (e) => {
    if (document.body.classList.contains('rail-qv-open')) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
      e.preventDefault();
      railTarget += e.deltaX * 0.9;
    }
  }, { passive: false });

  let railDrag = null;
  let railMoved = false;
  railZone.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    railDrag = { x: e.clientX, t: railTarget, lx: e.clientX, v: 0, tm: performance.now() };
    railMoved = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!railDrag) return;
    const dx = e.clientX - railDrag.x;
    if (Math.abs(dx) > 6 && !railMoved) {
      railMoved = true;
      railZone.classList.add('dragging');
      setRailHover(-1);
    }
    if (railMoved) {
      railTarget = railDrag.t - dx * 1.15;
      const now = performance.now();
      railDrag.v = (e.clientX - railDrag.lx) / Math.max(1, now - railDrag.tm);
      railDrag.lx = e.clientX;
      railDrag.tm = now;
    }
  });
  window.addEventListener('pointerup', () => {
    if (railDrag && railMoved) {
      railTarget -= railDrag.v * 260;
    }
    railDrag = null;
    railZone.classList.remove('dragging');
  });

  railZone.addEventListener('keydown', (e) => {
    if (document.body.classList.contains('rail-qv-open')) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      railTarget += railCfg.gap * railU;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      railTarget -= railCfg.gap * railU;
    }
  });

  document.getElementById('rail-prev').addEventListener('click', () => {
    railTarget = railClamp(railTarget - railCfg.gap * railU * 1.5, 0, railMaxS);
  });
  document.getElementById('rail-next').addEventListener('click', () => {
    railTarget = railClamp(railTarget + railCfg.gap * railU * 1.5, 0, railMaxS);
  });
  railProgressEl.addEventListener('click', (e) => {
    const r = railProgressEl.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
    railTarget = frac * railMaxS;
  });

  const isTouchRail = window.matchMedia('(hover: none)').matches;
  if (isTouchRail) railHintEl.textContent = 'Tap a dress · tap again to look closer';

  railPieces.forEach((o, i) => {
    o.hit.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !railDrag && !railLoadingAdd) setRailHover(i);
    });
    o.hit.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && railHov === i) setRailHover(-1);
    });
    o.hit.addEventListener('click', () => {
      if (railMoved || railLoadingAdd) return;
      if (isTouchRail && railHov !== i) {
        setRailHover(i);
        return;
      }
      openRailQV(i);
    });
  });

  // Hanging Quick-View & Fly-to-Bag
  function railQvGeom(k) {
    const mob = window.innerWidth <= 820;
    if (!mob) {
      return {
        s: 0.88 * railU,
        hx: Math.min(440 * railU, window.innerWidth * 0.34),
        top: 62 * railU
      };
    }
    const top = 56 * railU;
    const infoH = railQvInfo ? railQvInfo.offsetHeight : 280;
    const room = window.innerHeight - infoH - 36 * railU - top;
    const tallest = Math.max(railCrop('front', k).h, railCrop('back', k).h);
    return {
      s: Math.max(0.18 * railU, Math.min(0.46 * railU, room / Math.max(100, tallest))),
      hx: window.innerWidth / 2,
      top
    };
  }

  function buildRailQvImg(k) {
    railQvImg.innerHTML = '<div class="rail-face front"></div><div class="rail-face back"></div>';
    railQvImg.classList.remove('show-back');
    const { s, hx, top } = railQvGeom(k);
    const f = railQvImg.children[0];
    const b = railQvImg.children[1];
    const c = paintRailFace(f, 'front', k, s);
    paintRailFace(b, 'back', k, s);
    b.style.left = f.style.left;
    railQvImg.style.left = `${hx}px`;
    railQvImg.style.top = `${top}px`;
    railQvRod.style.left = `${hx - 0.75}px`;
    railQvRod.style.top = '0px';
    railQvRod.style.height = `${top + 4 * railU}px`;
    return { w: c.w * s, h: c.h * s, left: hx - (c.w * s) / 2, top };
  }

  function clearRailQvAnims() {
    railQvImg.getAnimations().forEach((a) => a.cancel());
  }

  function openRailQV(i) {
    const o = railPieces[i];
    const k = o.k;
    if (railQvIdx >= 0 && railQvIdx !== i) {
      railPieces[railQvIdx].el.style.visibility = '';
      railPieces[railQvIdx].front.style.opacity = '';
    }
    railQvIdx = i;
    railQvToken++;
    clearRailQvAnims();

    document.getElementById('rail-qv-count').textContent = `${i + 1} / ${railPieces.length}`;
    document.getElementById('rail-qv-name').textContent = o.dress.name;
    document.getElementById('rail-qv-price').textContent = formatMoney(o.dress.priceNGN);
    document.getElementById('rail-qv-meta-name').textContent = o.dress.name;

    railQvEl.querySelectorAll('.rail-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.view === 'front'));
    railQvEl.querySelectorAll('#rail-qv-sizes button').forEach((b, j) => b.classList.toggle('on', j === 1));

    document.body.classList.add('rail-qv-open');
    railQvEl.setAttribute('aria-hidden', 'false');
    const box = buildRailQvImg(k);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const srcEl = o.el.classList.contains('hov') ? o.front : o.side;
    const src = srcEl.getBoundingClientRect();
    const hk = parseFloat(railQvImg.style.left);
    const tp = box.top;
    const sx = Math.max(0.05, src.height / Math.max(1, box.h));
    const hookFromX = o.el.getBoundingClientRect().left;
    const hookFromY = src.top;

    railQvImg.style.transformOrigin = '0 0';
    railQvImg.style.opacity = '';
    railQvImg.animate(
      [
        { transform: `translate(${hookFromX - hk}px,${hookFromY - tp}px) scale(${sx})`, opacity: 0.6 },
        { transform: 'none', opacity: 1 }
      ],
      { duration: reduced ? 0 : 700, easing: 'cubic-bezier(.22,1,.36,1)' }
    );

    o.el.style.visibility = 'hidden';
    setRailHover(-1);
    railQvEl.querySelectorAll('[data-in]').forEach((el, j) => {
      el.style.transitionDelay = `${reduced ? 0 : 0.24 + j * 0.045}s`;
    });
  }

  function closeRailQV(after, toBag) {
    if (railQvIdx < 0) {
      if (after) after();
      return;
    }
    const o = railPieces[railQvIdx];
    const token = ++railQvToken;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    clearRailQvAnims();

    railQvEl.querySelectorAll('[data-in]').forEach((el) => { el.style.transitionDelay = '0s'; });
    document.body.classList.remove('rail-qv-open');
    railQvEl.setAttribute('aria-hidden', 'true');

    if (toBag) {
      railQvImg.innerHTML = '';
      railQvIdx = -1;
      o.el.style.visibility = '';
      if (!reduced) {
        o.drop.animate(
          [{ opacity: 0, transform: `translateY(${-24 * railU}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 520, delay: 260, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }
        );
      }
      o.av += 1.4;
      if (after) after();
      return;
    }

    o.el.style.visibility = '';
    o.front.style.opacity = '0';
    const r = o.side.getBoundingClientRect();
    const hk = parseFloat(railQvImg.style.left) || 0;
    const tp = parseFloat(railQvImg.style.top) || 0;
    const curBox = railQvImg.children[0] ? railQvImg.children[0].getBoundingClientRect() : { height: 1 };
    const sx = Math.max(0.05, r.height / Math.max(1, curBox.height));
    const hookX = o.el.getBoundingClientRect().left;
    const hookY = r.top;

    const anim = railQvImg.animate(
      [
        { transform: 'none', opacity: 1 },
        { transform: `translate(${hookX - hk}px,${hookY - tp}px) scale(${sx})`, opacity: 0 }
      ],
      { duration: reduced ? 0 : 480, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' }
    );
    const finish = () => {
      o.front.style.opacity = '';
      if (token !== railQvToken) return;
      anim.cancel();
      railQvImg.innerHTML = '';
      railQvIdx = -1;
      if (after) after();
    };
    anim.onfinish = finish;
    anim.oncancel = () => { o.front.style.opacity = ''; };
  }

  document.getElementById('rail-qv-close').addEventListener('click', () => closeRailQV());
  railQvEl.querySelector('.rail-qv-backdrop').addEventListener('click', () => closeRailQV());
  document.getElementById('rail-qv-specs').addEventListener('click', () => {
    if (railQvIdx < 0) return;
    const dressId = railPieces[railQvIdx].dress.id;
    closeRailQV(() => openQuickView(dressId));
  });

  railQvEl.querySelectorAll('.rail-tabs button').forEach((btn) => {
    btn.addEventListener('click', () => {
      railQvEl.querySelectorAll('.rail-tabs button').forEach((x) => x.classList.toggle('on', x === btn));
      const back = btn.dataset.view === 'back';
      RAIL_LOADED[back ? 'back' : 'front'].then(() => {
        if (btn.classList.contains('on')) railQvImg.classList.toggle('show-back', back);
      });
    });
  });

  railQvEl.querySelectorAll('#rail-qv-sizes button').forEach((btn) => {
    btn.addEventListener('click', () => {
      railQvEl.querySelectorAll('#rail-qv-sizes button').forEach((x) => x.classList.toggle('on', x === btn));
    });
  });

  document.getElementById('rail-qv-add').addEventListener('click', () => {
    if (railLoadingAdd || railQvIdx < 0) return;
    railLoadingAdd = true;
    const addBtn = document.getElementById('rail-qv-add');
    const addTxt = document.getElementById('rail-qv-add-txt');
    addBtn.classList.add('loading');
    addTxt.textContent = 'Adding...';

    const dress = railPieces[railQvIdx].dress;
    const selectedSize = document.querySelector('#rail-qv-sizes button.on')?.textContent?.trim() || 'S';
    const v = dress.variants.find((vr) => vr.o[0] === selectedSize) || dress.variants[1];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setTimeout(() => {
      const face = railQvImg.children[railQvImg.classList.contains('show-back') ? 1 : 0];
      const fr = face ? face.getBoundingClientRect() : null;
      let fly = null;
      if (face && fr && fr.width > 0) {
        fly = face.cloneNode();
        fly.className = 'rail-fly';
        Object.assign(fly.style, {
          left: `${fr.left}px`,
          top: `${fr.top}px`,
          width: `${fr.width}px`,
          height: `${fr.height}px`
        });
        document.body.appendChild(fly);
      }

      closeRailQV(() => {
        addBtn.classList.remove('loading');
        addTxt.textContent = 'Add to bag';
        railLoadingAdd = false;
      }, true);

      const land = async () => {
        if (fly) fly.remove();
        await window.RunwayBag.add([{ id: v.id, quantity: 1 }]);
      };

      if (reduced || !fly || !fr) {
        land();
        return;
      }

      const bagBtn = document.getElementById('open-bag');
      const br = bagBtn.getBoundingClientRect();
      const endS = Math.max(0.04, (br.height * 1.6) / Math.max(1, fr.height));
      const dx = br.left + br.width / 2 - (fr.left + fr.width / 2);
      const dy = br.top + br.height / 2 - (fr.top + fr.height * 0.42);

      const anim = fly.animate(
        [
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: `translate(${dx * 0.45}px,${dy * 0.45 - 90 * railU}px) scale(${(1 + endS) * 0.42})`, opacity: 1, offset: 0.45 },
          { transform: `translate(${dx}px,${dy}px) scale(${endS})`, opacity: 0.35 }
        ],
        { duration: 820, easing: 'cubic-bezier(.55,.05,.35,1)', fill: 'forwards' }
      );
      anim.onfinish = land;
    }, reduced ? 0 : 750);
  });

  function runRailIntro() {
    if (railStartedIntro) return;
    railStartedIntro = true;
    railSection.classList.remove('is-loading');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const easeDrop = 'cubic-bezier(.2,.9,.3,1)';
    railPieces.forEach((o, i) => {
      o.drop.animate(
        [{ transform: `translateY(${-42 * railU}px)`, opacity: 0, filter: 'blur(6px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }],
        { duration: 600, delay: i * 50, easing: easeDrop, fill: 'backwards' }
      );
      setTimeout(() => { o.av += (i % 2 ? 1 : -1) * 1.5; }, i * 50 + 360);
    });
    railSection.querySelectorAll('.rail-headline .w').forEach((w, i) => {
      w.animate(
        [{ filter: 'blur(12px)', opacity: 0, transform: `translateY(${6 * railU}px)` }, { filter: 'blur(0)', opacity: 1, transform: 'none' }],
        { duration: 760, delay: 40 + i * 100, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' }
      );
    });
    ['.rail-foot-left', '.rail-nav-cluster', '.rail-foot-right'].forEach((sel, i) => {
      const el = railSection.querySelector(sel);
      if (el) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: 500 + i * 80, easing: 'ease-out', fill: 'backwards' });
    });
  }

  railLayout();
  railBounds();
  requestAnimationFrame(railFrame);

  if ('IntersectionObserver' in window) {
    const railObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        railVisible = entry.isIntersecting;
        if (entry.isIntersecting && !railStartedIntro) {
          Promise.all([document.fonts.ready, RAIL_LOADED.side, RAIL_LOADED.front]).then(runRailIntro);
        }
      });
    }, { threshold: 0.08 });
    railObs.observe(railSection);
  } else {
    railVisible = true;
    Promise.all([document.fonts.ready, RAIL_LOADED.side, RAIL_LOADED.front]).then(runRailIntro);
  }
  setTimeout(runRailIntro, 2400);

  // 7. Section 5: Dual-Layer Woven Heritage Spotlight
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

  // 8. Section 6: Balanced Couture Archive + Quick-View Modal
  const collectionGrid = document.getElementById('collection-grid');
  const quickViewModal = document.getElementById('quickview-modal');

  function renderCollection() {
    const isAll = state.category === 'all';
    const basePool = isAll
      ? ARCHIVE_IDS.map((id) => ALL_ITEMS.find((x) => x.id === id)).filter(Boolean)
      : ALL_ITEMS.filter((item) => item.category === state.category);

    collectionGrid.innerHTML = basePool.map((item, idx) => {
      let spanClass = '';
      if (isAll) {
        if (idx < 2) spanClass = 'is-featured';
        else if (idx < 6) spanClass = 'is-quarter';
      } else if (basePool.length === 8) {
        spanClass = 'is-quarter';
      }
      const subtitle = (LOOKS[item.lookIdx] && LOOKS[item.lookIdx].name) || item.lookName || 'Atelier Rail';
      return `
        <article class="piece-card ${spanClass}" data-piece-id="${item.id}" tabindex="0" role="button" aria-label="Inspect ${item.name}">
          <div class="piece-thumb">
            <img src="${item.img}" alt="${item.name}" loading="lazy">
          </div>
          <div class="piece-meta-row">
            <h3>${item.name}</h3>
            <span class="piece-price" data-price-ngn="${item.priceNGN}">${formatMoney(item.priceNGN)}</span>
          </div>
          <p class="piece-subtitle">${subtitle}</p>
        </article>
      `;
    }).join('');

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

  function syncCurrency(newCurr) {
    state.currency = newCurr;
    document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((inp) => {
      inp.checked = inp.value === newCurr;
    });
    document.querySelectorAll('[data-price-ngn]').forEach((el) => {
      const ngn = Number(el.dataset.priceNgn);
      if (Number.isFinite(ngn)) el.textContent = formatMoney(ngn);
    });
    syncRailCurrency();
    renderCollection();
    window.RunwayBag.render();
    if (state.quickViewId) {
      const piece = ALL_ITEMS.find((c) => c.id === state.quickViewId);
      if (piece) document.getElementById('qv-price').textContent = formatMoney(piece.priceNGN);
    }
  }

  document.querySelectorAll('input[name="currency"], input[name="currency-mobile"]').forEach((input) => {
    input.addEventListener('change', (e) => syncCurrency(e.target.value));
  });

  function openQuickView(pieceId) {
    const piece = ALL_ITEMS.find((c) => c.id === pieceId);
    if (!piece) return;
    state.quickViewId = pieceId;
    document.getElementById('qv-img').src = piece.img;
    document.getElementById('qv-img').alt = piece.name;
    document.getElementById('qv-title').textContent = piece.name;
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

  document.getElementById('qv-add-btn').addEventListener('click', async () => {
    const piece = ALL_ITEMS.find((c) => c.id === state.quickViewId);
    if (!piece) return;
    const selectedSize = document.querySelector('input[name="qv-size"]:checked')?.value || 'M';
    const v = piece.variants.find((vr) => vr.o[0] === selectedSize) || piece.variants[2];
    await window.RunwayBag.add([{ id: v.id, quantity: 1 }]);
    closeQuickView();
  });

  // 9. Mobile Menu, Newsletter & Container-Fitted Footer Wordmark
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
      status.textContent = 'Enter a valid email address to receive lookbook dispatches.';
      return;
    }
    status.textContent = 'Subscribed to KÓLÀ Studio seasonal dispatches.';
    emailInput.value = '';
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (document.body.classList.contains('rail-qv-open')) closeRailQV();
      else if (!quickViewModal.hidden) closeQuickView();
    }
  });

  const footerWordEl = document.getElementById('giant-footer-wordmark');
  function sizeFooterWord() {
    if (!footerWordEl) return;
    const m = document.createElement('div');
    m.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;white-space:nowrap;font:800 100px/0.86 Syne,sans-serif;letter-spacing:-0.05em';
    m.textContent = 'KÓLÀ STUDIO';
    document.body.append(m);
    const wRatio = m.getBoundingClientRect().width / 100;
    m.remove();
    const parent = footerWordEl.parentElement;
    let availW = window.innerWidth;
    if (parent) {
      const cs = getComputedStyle(parent);
      availW = parent.clientWidth - parseFloat(cs.paddingLeft || '0') - parseFloat(cs.paddingRight || '0');
    }
    const targetW = Math.max(180, availW) * 0.94;
    const fitW = targetW / Math.max(1, wRatio);
    footerWordEl.style.fontSize = `${Math.max(22, Math.min(fitW, 170))}px`;
  }
  sizeFooterWord();
  document.fonts.ready.then(sizeFooterWord);

  // 10. Unified 60fps Scroll Engine (Filmstrip Scroll Glide + Interactive Offset)
  let ticking = false;

  function onScrollFrame() {
    ticking = false;
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    if (vw <= 960) {
      filmScrollX = 0;
      filmstripTrack.style.transform = '';
      filmstripBgWord.style.setProperty('--bg-word-x', '0px');
      const ms = Math.max(0, filmstripTrack.scrollWidth - filmstripTrack.clientWidth);
      updateFilmUI(filmstripTrack.scrollLeft, ms);
      return;
    }

    const fRect = filmstripSection.getBoundingClientRect();
    const fTravel = Math.max(1, filmstripSection.offsetHeight - vh + 88);
    const fp = Math.max(0, Math.min(1, (-fRect.top + 88) / fTravel));
    const maxShift = filmMaxShift();
    filmScrollX = fp * maxShift;
    kickFilmLoop();
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScrollFrame);
    }
  }, { passive: true });

  window.addEventListener('resize', () => {
    sizeFooterWord();
    railLayout();
    onScrollFrame();
  }, { passive: true });

  renderFilmstrip();
  renderCollection();
  onScrollFrame();
})();
