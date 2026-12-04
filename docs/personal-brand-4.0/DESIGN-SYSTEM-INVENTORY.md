# WEB-TASK-01-03 — existing visual identity inventory
Baseline: PersonalPortfolio 3.0.3 candidate, existing BrandMark and original CSS. Design decision WEB-DEC-006 Optimized Design Evolution; do not introduce new branding.
## Foundation
- Font: Inter 300/400/500/600 with system fallback. Existing Google-hosted CSS retained (privacy debt; self-host evaluation later). No new font or palette.
- Light foreground #0a0a0a, background #fff; surfaces #f4f4f2 and #0a0a0a. Muted #4b4b4b / #d0d0d0; existing translucent borders.
- Page gutter clamp(1rem, 2.6vw, 2.5rem); content max 88rem; section gap clamp(4.5rem,9vw,8.5rem); card gap clamp(.875rem,2vw,1.5rem). Radius .875rem / 1.25rem / 1.75rem.
- Existing CSS variables moved unchanged into src/styles/tokens.css. Global stylesheet remains authoritative for current component styles.
- Shared SiteLayout owns skip link, header, menu, main, footer slot and focus/inert behaviour. Existing Navbar, MenuOverlay, SectionHeader and Contact reused; no copy changes. Future route-specific header/footer/CTA work belongs to WEB-IMP-02/03.
- MotionConfig user reduced motion; no opacity:0 entrance on essential pre-rendered content. Static responsive poster with video mounted after hydration only when motion allowed. Existing animation for menu/slider retained until redesign. Legacy Proof removed at latest WEB-IMP-02.
- Keyboard focus styling and min-width 320px retained. Current native no-JS anchors and language links remain usable.
## Evidence / limitations
Prior SSG candidate 671a1ce6120d91d29bbfae2a350f7830aec3a81b: 10/10 node tests; 18/18 browser scenarios, no hydration error detected, both no-JS pages visible, mobile Performance PL 99 EN 98; desktop 100 both. Current refactor requires its own CI evidence. Manual visual comparison, zoom/reflow, Safari and landscape remain NOT VERIFIED. Screenshots from CI prior runs were runner-local; not reviewed. No release authorization.
