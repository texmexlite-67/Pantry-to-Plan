# Pantry-to-Plan

A responsive, interactive product prototype for resourceful cafés, bakeries, and catering kitchens. Built with React, TypeScript, Vite, and Lucide icons.

## Explore

The preview opens on the sample kitchen dashboard. Choose **Visit our website** in the sidebar to explore the connected public site. Public-site trial and sign-in controls open the local workspace setup flow.

### Working features

- Inventory creation, editing, removal, stock adjustment, reminders, search, storage filters, sorting, pagination, and CSV import/export.
- Three recipe templates matched against selected stock, portions, preparation time, equipment, dietary preferences, prohibited ingredients, and optional cost limits.
- Compatible mass/volume unit conversion, cost-per-portion calculations, missing/short-stock indicators, and explicit costing assumptions.
- Saved and edited recipe ideas, local menu drafts and publication review, copied descriptions, printable menu cards, and archiving.
- Recorded ingredient usage, discarded ingredients, and sales; separate estimated ingredient values and recorded quantities; CSV reports.
- Business preferences, illustrative team invitations, notification settings, edit history, workspace export, sample reset, and local data deletion.
- Responsive navigation, visible keyboard focus, arrow-key tabs, modal focus containment, reduced-motion support, and a skip-to-content link.

## Important scope

This is a **local frontend preview**, not a production SaaS service:

- Workspace records are stored in this browser's `localStorage`.
- No backend, database, authentication provider, billing, email delivery, role enforcement, cloud backup, or external AI service is connected.
- Recipe suggestions use clearly labeled templates, not live AI generation. All recipes require kitchen review; ingredient dates never establish food safety.
- Publishing changes only the local menu. It does not update external channels or automatically deduct stock.
- Cost and food-only margin estimates exclude labour, overheads, and unpriced ingredients. They are not confirmed financial savings.
- The sample reporting clock is 21 December 2026, with deterministic example data.
- Public pricing is illustrative. Do not enter confidential data on a shared device.

The privacy and limitations dialog is available in both experiences.

## Commands

```sh
npm install
npm run dev
npm run build
npm run check
npm test
```

Browser tests use Playwright:

```sh
npx playwright install --with-deps chromium
npm run test:ui
npm run test:a11y
```

The test runners start a temporary local static preview and close it when finished. Screenshots and accessibility output go to `.cache/qa/` (not required by the application).

## Verification

- TypeScript checks and production build pass.
- Data tests cover costs, yield scaling, compatible unit conversions, ingredient identity matching after imports, dietary policies, CSV parsing, and spreadsheet-formula-safe exports.
- Browser tests cover the main inventory-to-menu workflow, reporting, printing controls, business settings, persistence, public-site controls, onboarding, CSV import, constrained empty states, recipe edits, and deletion.
- Layout checks cover 360, 390, 768, 1024, and 1440-pixel viewports without document-level horizontal overflow.
- Automated WCAG A/AA checks pass on the six main app pages, public site, and tested ingredient/recipe dialogs. Automated checks are not a substitute for a full manual accessibility audit.

## Visual assets

- Tomato soup image: custom AI-generated food imagery, bundled as an optimized WebP.
- Banana bread: David Payne / Pexels.
- Spinach and feta tart: Valeria Boltneva / Pexels.
- Typography: DM Sans and Lora, loaded through Google Fonts.
- Ingredient and botanical illustrations: inline SVG components.
