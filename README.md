# KÓLÀ Studio

Sculptural Lagos-to-Paris luxury womenswear showcase built with zero external build dependencies (HTML5, CSS3, ES JavaScript) and interactive 3D runway motion.

## Architecture & Interactive Highlights
- **3D Turning Ring Runway (`<runway-section>`)**: Custom web component replicating the `Try the Look.` gallery architecture with 12 ring bodies (`6 + 6` clones), critically damped `K=95` spring physics, progressive depth blur (`0px` to `6.5px`), transparent 9:16 couture dress cutouts snapped to floor contact shadows via canvas alpha scanning (`findFeet()`), custom inertia `Drag / View` cursor, `950ms` FLIP zoom-in lightbox with pulsing numbered pins and glass tooltips, `01–06` expanding 5s autoplay bar, inline desktop size pickers, and mobile horizontal snap strip with bottom-sheet size picker.
- **Scroll-Velocity Skewed Horizontal Couture Filmstrip (`#filmstrip`)**: `250vh` pinned stage translating all six vibrant silhouettes horizontally with damped scroll-velocity `skewX` lean and one-click runway jump.
- **17-Point Smoothstep Chromatic Couture Wipe (`#chromatic`)**: `970ms` directional `clip-path` wipe with differential parallax layers across six colour worlds (*Emerald*, *Saffron*, *Cobalt*, *Fuchsia*, *Tangerine*, *Amethyst*).
- **Pinned Atelier Disassembly (`#disassembly`)**: Animated dashed SVG leader lines (`stroke-dasharray: 7 5`) dissecting three signature house dresses plus a 10%-off *Atelier Trio* bundle drawer.
- **Woven Heritage Spotlight (`#craft`) & Balanced Archive (`#collection`)**: Dual-layer aso-oke weave cursor reveal, zero-orphan 12-piece archive with category filters, Quick-View modal, and unified multi-currency (`NGN ₦ / USD $ / EUR €`) Bag dialog with `.txt` shortlist export.
