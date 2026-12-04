# WEB-IMP-00 — candidate checkpoint (2026-12-04)
Status: HOLD / engineering verification pending. No production authorization.
Base: f32ef3871ced8dc7d0b731f893c4acb9bbf261b0; tree c630e3ac3e8634fbc8f65828ad3eae6ed0ecb675. Production v3.0.2.
PO authorized non-production branches, commits, draft PRs, preview and testing. Production branch main and automatic domain assignment confirmed by PO screenshots; no merge or promotion.
Scope: remove local environment file from candidate, ignore env files, align package/lock root and remove unused plugin-react lock entry (existing dependency versions retained), basic preflight and dist checks, npm ci and verification in Vercel build. No visual or routing changes.
Historical credential: expired according to unverified JWT metadata, no value retained in this report. History unchanged. Validate past access and complete redacted repository/history scan; no history rewrite without PO consent. Baseline is not a verified secure rollback target; existing production deployment and older rollback candidate recorded but require security qualification.
Tests: npm ci, npm run check, remote preview and smoke pending. Manifest-only remote check is not a Git history scan. Git index check must be verified separately. Full dependency audit, manual UX/performance baseline and branch protection verification pending.
Known SEO issue: www redirects to apex; current canonicals use www. Resolve in SEO/foundation scope. Root redirect intentionally retained until WEB-IMP-02.
Local toolchain Node 22.16.0/npm 10.9.2; requires Node 24. Use preview build as remote evidence, not substitute for missing manual/security checks.
Run: npm ci; npm run check; npm audit; review preview. Do not merge before exact SHA/tree approval and required tests PASS.

## First preview evidence
Candidate 26346b15dd35632646997e062b92cbb3a0087789, deployment dpl_2cndpk3Ns7ZJr3QMS82fnve17Yx5: READY, npm ci passed, Node 24 and manifest checks passed, 10/10 tests passed, Vite build and dist checks passed. Install reported 3 high vulnerabilities. Add mandatory npm audit --audit-level=high to both local and hosted checks; no waiver and no production release. New candidate must rerun tests. Full history scan, manual baseline and production approval pending.
