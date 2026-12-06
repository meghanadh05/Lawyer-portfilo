# Lawyer Portfolio Template

Reusable, compliance-first Next.js professional-information template for an Indian advocate or legal practice.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Before you customize

- Read `COMPLIANCE.md`. This template is a technical starting point, not a legal approval.
- Obtain review against the Bar Council of India Rules and the current position of the relevant State Bar Council before publication.
- Complete every placeholder in `components/config.js`; do not publish placeholder or unverified particulars.
- Confirm any required Bar Council intimation or approval procedure.

## Customize the template

- Update only permitted professional particulars in `components/config.js`.
- Set `SITE.name` and `SITE.brand` (`first`, `last`, `descriptor`) in `components/config.js`. The header, footer wordmark, intro animation, and page title all read from it, so a client branch normally changes only `config.js`.
- Review every area-of-practice and contact statement before publishing.
- Use only licensed imagery and fonts and obtain consent for identifiable professional photographs.

## Visual system

The portfolio uses only this modern monochrome palette:

- `#111111` — charcoal
- `#FFFFFF` — white
- `#E7E4DF` — warm light neutral
- `#1F6F6B` — teal accent
- `#55524D` — muted dark neutral

Alpha variants of these colors are allowed for borders, overlays, and shadows. Do not add another base color or full-color imagery. Run `npm run palette:check` before committing; use `npm run palette:fix` to normalize accidental color additions.

## General-enquiry form

The optional form sends submissions through Web3Forms. Before enabling it, review the provider, update the privacy notice, set and enforce a retention period, and confirm the deployment's data flows. Then create an access key, copy `.env.example` to `.env.local`, and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`.

## Project structure

- `components/compliance/DisclaimerGate.jsx`: entry notice and acknowledgement.
- `components/sections/Solutions.jsx`, `WhyIQL.jsx`, `Contact.jsx`: professional particulars and general-enquiry UI.
- `app/privacy/page.jsx`: privacy-notice template.
- `COMPLIANCE.md`: pre-publication checklist and primary sources.

## Branches

- `main`: reusable template with no individual lawyer's details.
- Client-specific branches customize only verified and permitted professional particulars.
- `lohith-law`: Lohith & Law customization with the initial firm name, metadata, and contact email.
