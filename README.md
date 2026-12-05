# Lawyer Portfolio Template

Reusable Next.js portfolio template for a law firm or independent legal practice.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Customize the template

- Update the firm name, tagline, and email in `components/config.js`.
- Replace the placeholder wordmarks in the header, footer, and preloader.
- Review all practice-area, experience, and contact copy before publishing.
- Replace the sample images in `public/images/` with licensed firm imagery.

## Add your 3 matters or projects
Edit `components/sections/projects.js` and replace the placeholder text in each of the 3 entries
(type, title, summary, problem, solution, outcome, tags; optional image and link).
Put images in `public/projects/` and reference them as `/projects/name.png`.

## Contact form email
The contact form sends submissions through Web3Forms. Create an access key at [web3forms.com](https://web3forms.com/), copy `.env.example` to `.env.local`, and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to your key. Restart the dev server after adding it. The access key is intended for use in the browser by Web3Forms.

## Project structure
- `components/three/Network.jsx` and `labels.js`: the 3D business network and its node labels
- `components/sections/Problem.jsx`, `Solutions.jsx`, `Work.jsx`, `WhyIQL.jsx`: primary page sections
- `app/sections-v2.css`: styles for those sections, plus the site-wide headline font, grain and node-mark motif


## Branches

- `main`: reusable template with no individual lawyer's details.
- Client-specific branches may customize branding and contact information.
