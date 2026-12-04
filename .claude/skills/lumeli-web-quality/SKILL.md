---
name: lumeli-web-quality
description: Use for planning, editing, reviewing, testing or deploying Lumeli's Next.js website and future client-grade web application features. Covers design quality, functionality, security, legal transparency, accessibility, and verified delivery.
---

# Lumeli — web application quality and delivery

## Source of truth
- Repo: `DDAY2301/centurion-web-studio`, branch `main`.
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS.
- Read `package.json`, `CLAUDE.md`, the affected route and its direct dependencies. Avoid broad recursive scans.
- Check `git status -sb` and `git rev-parse origin/main` before edits. If not on `main`, do not edit or commit; report precisely.
- Preserve working tree changes, never force-push or overwrite secrets. No new branches unless explicitly requested.
- Never repeat outdated session notes or claim a commit without checking GitHub.

## Capability: beyond brochure sites
- Offer custom responsive UI, interactive forms with real data handling, content-heavy platforms, multi-language routes, dashboards and API/CMS integration when needed and implemented.
- Prefer Next.js server and client components appropriately. Static rendering is acceptable for pages that need it; do not mistake Next.js for a purely static-site framework.
- For authenticated features, payments, database or external APIs: first agree requirements and security, then implement a tested backend. Do not invent integrations, active endpoints or customer projects.
- Keep marketing claims in the site limited to actual demonstrated work, clearly differentiating own work and specialist-partner services.

## Distinctive design
- Form a brief-specific visual concept before changes: audience, product goal, art direction, type hierarchy, color tokens and one defensible signature element.
- Avoid AI-template layouts, arbitrary numbered cards, random gradients, repeating stock photography, filler copy and decorative motion.
- Use licensed images with unique relevant context and maintained attribution; no invented portfolio imagery.
- Verify mobile, tablet and desktop layouts, contrast, visible focus, reduced motion, sensible alt text, keyboard navigation and meaningful errors/empty states.

## Legal, privacy and trust
- The operator is `CENTURION, trgovina in storitve, d.o.o.`; the legal notice is `/pravni-podatki`.
- Verify official registered company data against current records before changing identifiers.
- Do not assert GDPR/cookie/hosting compliance without inspecting actual providers, analytics, contact endpoints and retention flows.
- Check legal notice, contact details, privacy disclosures and their SL/EN discoverability.
- Never expose client data, API keys, personal test information or credentials.

## Tests and verification
- For code changes: `npm ci`, `npm run typecheck`, `npm run lint`, `npm test -- --runInBand`, `npm run build` and `npm audit --omit=dev`; report exact output and any environment blockers.
- Verify live deployment separately; a successful build or CI is not evidence that the site is live or connected to email.
- Smoke-test navigation and interactive controls, accessibility, contact form error handling, all language routes and the user journey.
- Fix at most two approaches to the same failure before reporting the blocker; do not loop or silently skip checks.
- No edits to unrelated projects, no automatic outreach emails, no fabricated results.

## Output
Return only: affected files; tests with measured results; commit SHA on remote main; live URL if actually verified; remaining issues and required human action.
