Product photos, used by the home page works grid and the product pages (see `products` in `src/i18n/content.ts`):

- `prod-opi.webp` — Chai sơn O.P.I Miniature / O.P.I Miniature Bottle
- `prod-thap-gold.webp` — Tháp Nghinh Phong 1:64 Gold / Nghinh Phong Tower 1:64 Gold
- `prod-tuna.webp` — Figure Cá Ngừ Đại Dương 1:64 / 1:64 Ocean Tuna Figure
- `prod-buddha-gold.webp` — Tượng Phật Như Lai Gold / Gold-Painted Tathagata Buddha

Process stage photos also live in this directory (`prod-thap.webp`, `prod-diorama.webp`, `prod-figure.webp`).

Replacing a photo later? Upload a file with the same name and re-deploy the site. If the new photo has a different size, update its `imgWidth` / `imgHeight` in `src/i18n/content.ts` too (a test checks that they match the file). Keep it `.webp`; compress it first (photos straight from a camera are typically several MB — see the compression note in the repo's README, or just re-run it through an image tool at ~80% quality, max ~1000px wide).
