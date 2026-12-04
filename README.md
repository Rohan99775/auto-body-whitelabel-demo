# White-Label US Auto Body & Collision Repair Demo

A high-converting, reusable React + TypeScript + Tailwind CSS v4 demo preview web application built for independent American auto body, collision repair, and paint workshops.

## Quick Client Rebranding (Under 3 Minutes)

All client-specific branding, contact details, hours, services, insurance notes, before/after showcase cases, customer reviews, and FAQs live in two centralized files:

1. **`src/config/shopConfig.ts`** — Update `DEFAULT_SHOP_CONFIG` (shop name, city/state, address, phone, email, hours, services, reviews, FAQs, and `SAMPLE_SHOP_PRESETS`).
2. **`src/config/themes.ts`** — Pick or customize the default accent theme (`crimson-carbon`, `amber-steel`, or `cobalt-blueprint`).
3. **`public/images/`** — Replace `hero-shop.jpg` and the paired `before-*.jpg` / `after-*.jpg` photos with a closed client's own shop and repair photography.

## Live Sales Demo Configurator

Click the unobtrusive **Demo Preview Mode** pill in the bottom-right corner to live-swap sample US shop presets, type a prospect's shop name/city/phone during a call, switch accent palettes, and copy the generated JSON config.

## Commands

```bash
npm install
npm run dev      # Start local Vite dev server
npm run build    # Type-check & create production bundle in dist/
npm run preview  # Preview production bundle locally
```
