# Personal Brand 4.0 — candidate release report
Status: RELEASE HOLD; never an authorization. Version 4.0.0. Candidate branch work/pb4-web-imp-07; exact SHA/tree and CI/Preview evidence must be verified from the published head (a commit cannot contain its own SHA).
## Scope and evidence ledger
Source of truth: approved Personal Brand 4.0 Implementation Kit v1.0, WEB-DEC-001–024. PO authorized stacked nonproduction implementation; no main merge/promotion. Blog article delivery deferred by PO; blog infrastructure tested with isolated fixtures and inactive on real Preview. Analytics OFF due unresolved qualification. No false completion of these functions.
| Stage | Candidate / recorded CI | Engineering evidence / open status |
|---|---|---|
| 00 | 5fb137926b2368bb16a7f7ea463b9fe241b427a6 / 47393313087 | 10 unit, 16 browser pass; historical secret and rollback HOLD |
| 01 | c1a27f573e41321316f4718d42c7f6267db291a1 / 47395704328 | 24 unit, 18 browser pass; SSG and content contract |
| 02 | af5befd85d0dc61a545c2c4ef7c072500216679b / 47397001801 | 25 unit, 18 browser pass; gateway, home, no Proof |
| 03 | 5585d7c6930982625e1442185510efabea70ec07 / 47398530695 | 25 unit, 36 browser pass; identity pages |
| 04 | 4c8a561b2faf239673234ac27c0991534d9c128f / 47399960604 | 27 unit, 42 browser pass; framework |
| 05 | b4453cfcc03f4ffc66d60065f568e5578d8c0457 / 47401813318 | 29 unit, 42 browser, 4 isolated article journeys pass |
| 06 | c7a0137ce1127ed1998194acddf37e4ec845e825 / 47403787498 | 29 unit, 48 browser, 4 fixture journeys pass; privacy text review, analytics HOLD |
| 07 | Published candidate head / pending CI | Final keyboard, reflow, motion and lab checks; no automatic acceptance |
Every prior result is historical evidence for that exact SHA, not current candidate PASS.
## T-01–T-10 acceptance
T-01 clean npm ci/build/check, T-02 static route registry, T-03 content/negative fixtures, T-04 metadata/link checks, T-05 functional browser smoke: run on exact candidate. T-06 current/dist/history secret scan and dependency audit: historical OIDC finding is unresolved, do not suppress. T-07 manual visual/zoom/orientation/cross-browser/keyboard review: NOT VERIFIED; automated reflow and keyboard tests supplement but do not replace manual evaluation. T-08 lab targets performance>=95, accessibility/best practices/SEO=100, LCP<=2500 ms, CLS<=0.1; field INP and real-user CWV NOT VERIFIED. T-09 local network/storage checks; privacy notice owner review and actual hosting/analytics configuration NOT VERIFIED. T-10 candidate Preview and HTTP checks required; production smoke NOT RUN (not authorized), rollback HOLD.
## Release gates
1. Security incident: historical .env.local OIDC token with declared 12h lifetime; current/dist scans clean on base, history one known finding. Exposure during validity; misuse and complete revocation/expiry scope not independently verified. Require incident review and actual disposition; no token value, no history rewrite or scan waiver.
2. Rollback: live production deployment dpl_EApAwckKy5UcQLsQdB9ozLdF5XyT at f32ef3871ced8dc7d0b731f893c4acb9bbf261b0 is NOT qualified safe due historical exposure. Verify secure rollback deployment/commit and method; no rollback execution on production without separate approval.
3. Main protection and actual deployment controls: confirm ruleset/branch policy, no auto-publish of work branches, exact approved candidate and no drift. No account settings modified.
4. Privacy: owner/legal review of notice, provider terms, legal basis, retention and transfers. Analytics OFF; full agreed metrics not delivered. Confirm scope disposition without paid upgrade or unqualified tracking. No consent banner claim of legal exemption.
5. Manual visual, accessible keyboard and assistive technology, 200% zoom, Chromium/Firefox/WebKit or real browser equivalents; PO accept actual candidate after review. No blanket WCAG certification.
6. Approved content deferred: keep blog routes inactive; no real article or attachment published. If 4.0 is to release without activation, record PO scope deferral explicitly; no invented articles.
7. All mandatory gates must PASS; then exact SHA/tree release authorization and approved merge/deploy. No production modification yet.
## Operational handover
Node 24.x, npm ci, npm run check, npm run dev; npm run preview after build. Static dist on Vercel. No backend. For content use ARTICLE-ONBOARDING.md. Analytics assessment in ANALYTICS-ASSESSMENT.md. Use original kit RELEASE_PROCESS, no force push, no bypass, no secrets. After authorization verify exact tree, production SHA/deployment/alias, every active route, TLS/headers, redirects, 404, sitemap/robots and asset smoke. If regression, stop and request authorized rollback to verified clean candidate; verify production after rollback and synchronize repository separately.
