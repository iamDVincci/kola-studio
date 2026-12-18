# KÓLÀ Studio

Sculptural Lagos-to-Paris luxury womenswear showcase built with zero external build dependencies (HTML5, CSS3, ES JavaScript) and interactive 3D runway motion.

## Architecture & Interactive Highlights
- **3D Turning Ring Runway (`<runway-section>`)**: Custom web component replicating the `Try the Look.` gallery architecture with 12 ring bodies (`6 + 6` clones), critically damped `K=95` spring physics, progressive depth blur (`0px` to `6.5px`), transparent 9:16 couture dress cutouts snapped to floor contact shadows via canvas alpha scanning (`findFeet()`), custom inertia `Drag / View` cursor, `950ms` FLIP zoom-in lightbox with pulsing numbered pins and glass tooltips, `01–06` expanding 5s autoplay bar, inline desktop size pickers, and mobile horizontal snap strip with bottom-sheet size picker.
- **Interactive Horizontal Couture Filmstrip (`#filmstrip`)**: Drag, swipe, Prev/Next buttons, horizontal trackpad wheel, progress scrubber, and scroll-velocity `skewX` lean revealing silhouettes tucked along the strip.
- **17-Point Smoothstep Chromatic Couture Wipe (`#chromatic`)**: `970ms` directional `clip-path` wipe with differential parallax layers across six colour worlds (*Emerald*, *Saffron*, *Cobalt*, *Fuchsia*, *Tangerine*, *Amethyst*).
- **The Atelier Rail (`#rail`)**: Warm-ivory curved gold rail displaying 20 hanging KÓLÀ dresses across 8 silhouettes (`Side`, `Front`, and `Back` views), inertial drag/wheel scrolling with damped spring hanger sway, 3D turn-to-face hover with neighbour parting, full-screen Hanging Quick-View, and fly-to-bag physics synced to `window.RunwayBag`.
- **Woven Heritage Spotlight (`#craft`) & Balanced Archive (`#collection`)**: Dual-layer aso-oke weave cursor reveal, zero-orphan 12-piece archive with category filters, Quick-View modal, and unified multi-currency (`NGN ₦ / USD $ / EUR €`) Bag dialog with `.txt` shortlist export.
