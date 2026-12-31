# UX-004 Visual and performance standards
User approved balancing premium automotive visuals with fast loading.
- Use pre-rendered realistic automotive assets, not runtime 3D for core gameplay.
- Use consistent lighting, distinct silhouettes, transparent optimized WebP or PNG, shared cached textures, and size variants as appropriate.
- Keep puzzle artwork readable at 32–48 CSS pixels; use labeled inventory and clear region boundaries.
- Proposed budgets: eight gameplay icons combined <= 256 KiB compressed; initial playable web payload <= 1 MiB compressed excluding optional garage assets; cold interactive startup <= 2 seconds on representative midrange devices; input feedback <= 100 ms; target 60 fps for short animations.
- Load core assets before play, lazy-load garage assets, cache for repeat play, and avoid network dependency during local puzzles.
- Respect reduced motion and avoid continuous decorative animation during puzzles.
- Measure on real iPhone and Android hardware and throttled web connections. Budgets are provisional targets, not measured results.
- Preserve visual quality through art direction, not excessive effects. Do not expand features at the expense of first-run usability.
