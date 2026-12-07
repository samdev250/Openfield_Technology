# Open Field Technologies — Official Brand Assets (`public/branding/`)

> **STRICT BRAND PROTECTION POLICY**
> Do **not** generate, redraw, approximate, recolor, distort, or substitute the Open Field Technologies logo.
> Until the official approved files are transferred from the founder's device, the application must render clearly labeled neutral placeholders.

## Required Official Files

Place the approved logo files in this directory using the exact filenames below:

1. `open-field-horizontal.png` (or `.svg` if provided alongside `.png`)
   - **Usage:** Primary header navigation, footer, corporate hero/documents.
   - **Notes:** Transparent background; preserve original aspect ratio and proportions.

2. `open-field-emblem.png` (or `.svg` if provided alongside `.png`)
   - **Usage:** Compact navigation, social profile badges, mobile drawer, loading/transition marks.
   - **Notes:** Circular Open Field Technologies emblem on transparent background.

3. `favicon.ico` / `icon.png` / `apple-icon.png`
   - **Usage:** Browser tab favicon and mobile home-screen icons (derived strictly from the approved official emblem once supplied).

4. `open-field-og.png` *(optional)*
   - **Usage:** Open Graph social sharing preview (`1200×630`).

## Replacement Checklist

- [x] Generated lossless HD transparent horizontal logo (`openfieldlogo-transparent.png`, `1228×432`) in `public/branding/` from approved original artwork and enabled in `src/lib/brand.ts`
- [ ] Copy `open-field-emblem.png` into `public/branding/`
- [ ] Verify contrast on both light (`#FFFFFF`, `#F5F7FA`) and dark (`#0B1F44`) backgrounds
- [x] Serve the official horizontal logo via `BrandLogo` (`hasOfficialHorizontalLogo: true`)
