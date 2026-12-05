# Clidemy – Complete Website Security Audit & Hardening Report

**Project:** Clidemy – Big Adventures for Little Planet Heroes! (`clidemy-redesign`)  
**Audit Date:** 2026-12-05  
**Target Branch:** `security-hardening` (branched from `main` at commit `1f56790`)  
**Target Deployment Platform:** Vercel  
**Intended Audience:** Children aged 3–8, Parents, and Educators  

---

## Security & Technology Inventory

| Component | Observed Implementation | Attack Surface Assessment |
|---|---|---|
| **Frontend Framework** | `react@18.3.1`, `react-dom@18.3.1` | Client-side React SPA; uses JSX auto-escaping |
| **Build Tooling** | `vite@7.3.8`, `@vitejs/plugin-react@4.7.0`, `tailwindcss@3.4.19`, `postcss@8.5.34`, `autoprefixer@10.7.1` | Static bundle output (`dist/`) |
| **UI & Animation Libraries** | `framer-motion@11.18.2`, `lucide-react@0.468.0` | Requires `style-src 'unsafe-inline'` if strict CSP blocks inline `style` attributes |
| **Backend / API / Database** | **None present** | No server endpoints, SQL/NoSQL databases, or server-side sessions exist in this repository |
| **Authentication / Sessions** | **None present** | No login, registration, password reset, cookies, `localStorage`, or `sessionStorage` usage |
| **Forms & File Uploads** | **None present** | Zero `<form>`, `<input>`, `<textarea>`, or file-upload fields; only in-memory game clicks and drag-and-drop ID matching |
| **External Media & Network** | Google Fonts (`https://fonts.googleapis.com`, `https://fonts.gstatic.com`), outbound HTTPS links to `https://clidemy.com/` and `https://www.youtube.com/results?...`, `mailto:ask@clidemy.com` | All 8 visual assets (`7 .jpg` illustrations + `favicon.svg`) are hosted locally in `public/` |
| **Browser APIs** | `window.speechSynthesis` (user-triggered read-aloud only), Fullscreen API (`requestFullscreen`) | No audio autoplay; speech cancels cleanly on modal close and component unmount |
| **Analytics / Tracking** | **None present** | Zero third-party analytics, pixels, or advertising scripts |

---

## A. Executive Summary

Clidemy is currently a **100% client-side static educational web application** built with React 18, Vite, Tailwind CSS, Framer Motion, and Lucide Icons. Because the application has no backend, database, authentication system, cookies, `localStorage`/`sessionStorage`, or user-submitted forms, its inherent attack surface is small compared to dynamic web applications.

Static code scanning, Git history inspection (`git log --all --stat`), and `npm audit` across all 185 installed packages found **0 critical vulnerabilities**, **0 exposed API keys or secrets**, **0 dangerous DOM injection sinks** (`dangerouslySetInnerHTML`, `innerHTML`, `eval`, `new Function`), and **0 vulnerable npm packages**.

The primary gaps identified were **deployment and header hardening** (missing `vercel.json` HTTP security headers including clickjacking protection and CSP), **external link / drag-payload defensive validation**, **production build source-map suppression**, and **parent-facing children's privacy transparency**. These items were remediated on the `security-hardening` branch.

> **Important Disclaimer:** No automated code audit or static scan can certify a website as "100% secure." This report reflects observed code, dependency, and build checks performed locally on 2026-12-05. Production headers in `vercel.json` must be verified against live Vercel response headers after deployment, and formal legal review is recommended before introducing any data collection, analytics, or parent forms in the future.

---

## B. Critical Vulnerabilities

**None identified** in the current static frontend codebase.

- **Secrets & Credentials Check:** Searched all tracked source files and Git commits (`5430018`, `1f56790`) for `.env` files, `VITE_` secrets, `API_KEY`, `SECRET`, `PASSWORD`, `TOKEN`, and private keys. Result: **0 secrets found**, **0 `.env` files tracked**, and `.gitignore` was expanded to block `.env.*` (except `!.env.example`), `*.pem`, `*.key`, `*.p12`, and `.vercel`.
- **SQL / Database Injection & Broken Access Control / Auth:** Not applicable to the current architecture because no backend, database, or authentication system exists. If a backend or CMS is added later, parameterized queries, server-side authorization, CSRF tokens, and rate limiting must be designed before launch.

---

## C. High-Risk Vulnerabilities

### 1. Missing HTTP Security Response Headers & Clickjacking Protection on Vercel
- **Severity:** High (Deployment Security Misconfiguration)
- **Affected File:** Project root (`vercel.json` did not exist)
- **Description:** Without explicit HTTP response headers in `vercel.json`, Vercel deployments serve static HTML/JS without `X-Frame-Options`, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, or `Strict-Transport-Security`.
- **Potential Impact:** Third-party sites could embed Clidemy inside an `<iframe>` (clickjacking), browsers could MIME-sniff responses, and unintended browser permissions (camera, microphone, geolocation) or untrusted script origins would not be restricted at the HTTP header layer.
- **Recommended Fix:** Add `vercel.json` with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()`, `Strict-Transport-Security: max-age=63072000; includeSubDomains`, and `Content-Security-Policy-Report-Only` tailored to Clidemy's exact origins (`'self'`, `https://fonts.googleapis.com`, `https://fonts.gstatic.com`, and `https://www.youtube-nocookie.com` for future embeds, with `frame-ancestors 'none'` and `object-src 'none'`).
- **Fixed?:** **Yes** — created [vercel.json](file:///d:/new%20side%20hustle/vercel.json).
- **Verification:** Inspected `vercel.json` structure and confirmed Vite build completes cleanly; live HTTP header emission must be verified in Vercel preview/production responses after deployment (see Section G).

---

## D. Medium-Risk Issues

### 2. Missing Parent-Facing Children's Privacy Promise & External Link Boundary Notice
- **Severity:** Medium (Children's Privacy & Transparency)
- **Affected Files:** `src/components/ParentsSection.jsx`, `src/components/Footer.jsx`, `src/components/VideoLearningSection.jsx`
- **Description:** Although Clidemy collects no personal information, there was no explicit privacy disclosure explaining data practices to parents or clearly warning that outbound YouTube buttons leave the Clidemy site.
- **Potential Impact:** Parents evaluating the site for children aged 3–8 lacked clear visibility into data handling, and clicking external YouTube links moves children onto an external platform with its own tracking/recommendations.
- **Recommended Fix:** Add a clear **Children's Privacy Promise** (`#privacy`) in the **For Parents** section and link it in the footer; label outbound YouTube controls clearly as external.
- **Fixed?:** **Yes** — added `#privacy` notice in [ParentsSection.jsx](file:///d:/new%20side%20hustle/src/components/ParentsSection.jsx), linked in [Footer.jsx](file:///d:/new%20side%20hustle/src/components/Footer.jsx), and updated the YouTube button label in [VideoLearningSection.jsx](file:///d:/new%20side%20hustle/src/components/VideoLearningSection.jsx).
- **Verification:** Verified in production build and live browser inspection.

### 3. Missing External URL Protocol & Host Allowlist Enforcement (Open-Redirect / `javascript:` Defense-in-Depth)
- **Severity:** Medium (Defense-in-Depth against Open Redirects / Unsafe URLs)
- **Affected Files:** `src/components/Footer.jsx`, `src/components/ParentsSection.jsx`, `src/components/VideoLearningSection.jsx`
- **Description:** External URLs were passed directly to `href` attributes without a centralized HTTPS + trusted-hostname check. While all current URLs in `clidemyData.js` are static constants, future updates or dynamic video catalogs could accidentally introduce unsafe schemes (`javascript:`, `http://`) or untrusted domains.
- **Potential Impact:** Unsafe schemes or untrusted external redirects if data sources later become dynamic.
- **Recommended Fix:** Create a strict URL validator (`getSafeExternalHttpsUrl`) allowlisting only `https:` and trusted Clidemy/YouTube hostnames, and ensure all `target="_blank"` links retain `rel="noopener noreferrer"`.
- **Fixed?:** **Yes** — created [security.js](file:///d:/new%20side%20hustle/src/utils/security.js) and applied it to external links; verified all `target="_blank"` links carry `rel="noopener noreferrer"`.
- **Verification:** Executed automated Node unit test confirming `javascript:alert(1)`, `http://clidemy.com/`, and `https://evil.example/phish` safely fall back to `https://clidemy.com/`, while valid `https://clidemy.com/` and `https://www.youtube.com/...` URLs pass (`PASS: all 5 external URL validation cases passed`).

---

## E. Low-Risk Issues

### 4. Production Source Map & Referrer Meta Explicit Hardening
- **Severity:** Low (Security Misconfiguration / Information Exposure)
- **Affected Files:** `vite.config.js`, `index.html`, `.gitignore`
- **Description:** `vite.config.js` relied on defaults without explicitly declaring `build.sourcemap: false`, `index.html` lacked a `<meta name="referrer">` fallback for non-Vercel local previews, and `.gitignore` only ignored `.env` and `.env.local`.
- **Potential Impact:** Accidental exposure of `.env.*` files if added later, or source maps if a build preset enabled them.
- **Recommended Fix:** Explicitly set `build: { sourcemap: false }` in `vite.config.js`, add `<meta name="referrer" content="strict-origin-when-cross-origin" />` to `index.html`, and expand `.gitignore`.
- **Fixed?:** **Yes** — updated [vite.config.js](file:///d:/new%20side%20hustle/vite.config.js), [index.html](file:///d:/new%20side%20hustle/index.html), and [.gitignore](file:///d:/new%20side%20hustle/.gitignore).
- **Verification:** Ran `npm run build` and confirmed `dist/assets/` contains only `index-BC2iXyb8.css` and `index-C17knMHo.js` with zero `.map` files.

### 5. Drag-and-Drop Payload Validation & SpeechSynthesis Cleanup
- **Severity:** Low (Input Hardening & Browser Resource Hygiene)
- **Affected Files:** `src/components/games/RecyclingChallengeGame.jsx`, `src/components/MeetRiyaSection.jsx`, `src/components/VideoLearningSection.jsx`
- **Description:** `RecyclingChallengeGame.jsx` fell back to `activeItem` if an unrecognized drag payload was dropped onto a bin, and `MeetRiyaSection.jsx` / `VideoLearningSection.jsx` did not cancel `window.speechSynthesis` on component unmount.
- **Potential Impact:** Dragging arbitrary external text onto a recycling bin could trigger sorting of the currently highlighted item; audio narration could briefly continue if the component unmounted mid-sentence.
- **Recommended Fix:** Validate drag payloads strictly (`typeof rawDroppedId === 'string' && rawDroppedId.length <= 40` and exact match in `remainingItems`) and cancel `window.speechSynthesis` in `useEffect` cleanup hooks.
- **Fixed?:** **Yes** — updated [RecyclingChallengeGame.jsx](file:///d:/new%20side%20hustle/src/components/games/RecyclingChallengeGame.jsx), [MeetRiyaSection.jsx](file:///d:/new%20side%20hustle/src/components/MeetRiyaSection.jsx), and [VideoLearningSection.jsx](file:///d:/new%20side%20hustle/src/components/VideoLearningSection.jsx).
- **Verification:** Verified via production build and UI inspection.

---

## F. Security Improvements Implemented

1. Created [vercel.json](file:///d:/new%20side%20hustle/vercel.json) with `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Strict-Transport-Security`, `Content-Security-Policy-Report-Only`, and static asset `Cache-Control` headers.
2. Created [security.js](file:///d:/new%20side%20hustle/src/utils/security.js) (`getSafeExternalHttpsUrl`) and applied it to all external links in [Footer.jsx](file:///d:/new%20side%20hustle/src/components/Footer.jsx), [ParentsSection.jsx](file:///d:/new%20side%20hustle/src/components/ParentsSection.jsx), and [VideoLearningSection.jsx](file:///d:/new%20side%20hustle/src/components/VideoLearningSection.jsx).
3. Added `<meta name="referrer" content="strict-origin-when-cross-origin" />` to [index.html](file:///d:/new%20side%20hustle/index.html).
4. Configured `build: { sourcemap: false }` in [vite.config.js](file:///d:/new%20side%20hustle/vite.config.js).
5. Expanded [.gitignore](file:///d:/new%20side%20hustle/.gitignore) to exclude `.env.*` (while keeping `!.env.example`), `*.pem`, `*.key`, `*.p12`, and `.vercel`.
6. Added the `#privacy` **Children's Privacy Promise** block to [ParentsSection.jsx](file:///d:/new%20side%20hustle/src/components/ParentsSection.jsx) and linked it in [Footer.jsx](file:///d:/new%20side%20hustle/src/components/Footer.jsx).
7. Hardened drag-and-drop payload validation in [RecyclingChallengeGame.jsx](file:///d:/new%20side%20hustle/src/components/games/RecyclingChallengeGame.jsx) and `speechSynthesis` unmount cleanup in [MeetRiyaSection.jsx](file:///d:/new%20side%20hustle/src/components/MeetRiyaSection.jsx) and [VideoLearningSection.jsx](file:///d:/new%20side%20hustle/src/components/VideoLearningSection.jsx).

---

## G. Issues Requiring Manual Action

1. **Promote CSP from Report-Only to Enforcing:** After deploying the `security-hardening` / `main` branch to a Vercel preview URL, check the browser console for any CSP Report-Only violations (e.g., Google Fonts or Framer Motion inline styles). Once verified clean, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy` in `vercel.json`.
2. **Verify Vercel Domain HTTPS & HSTS:** Confirm HTTPS certificates and domain DNS for `clidemy.com` in the Vercel Dashboard before considering HSTS `preload`.
3. **Vercel & GitHub Access Controls:**
   - Enable Vercel **Deployment Protection** (Password / Vercel Authentication) for non-production preview deployments if previews should not be public.
   - Keep GitHub branch protection enabled on `main` (require PR reviews, disable force pushes) and enable GitHub Dependabot alerts & secret scanning on `GodJoker18/Clidemy-Internship`.
   - Ensure any future Vercel environment variables storing private keys are **not** prefixed with `VITE_` and are only consumed by serverless API routes, never frontend bundles.
4. **Optional Self-Hosting of Google Fonts:** Currently `index.html` loads `Fredoka`, `Baloo 2`, and `Nunito` from `https://fonts.googleapis.com` / `https://fonts.gstatic.com`. To eliminate even Google Fonts' external CDN requests (for maximum child privacy), consider bundling fonts locally (e.g., via `@fontsource`).
5. **Legal & Regulatory Review Before Future Data Collection:** See Section H.

---

## H. Children's Privacy Review

### Current Data Collection Inventory
- **Names, emails, phone numbers, birth dates, home addresses, school info:** **Not collected.**
- **Location, photos, videos, voice recordings:** **Not collected** (the `Permissions-Policy` header in `vercel.json` also explicitly denies `camera=()`, `microphone=()`, and `geolocation=()`).
- **Cookies / `localStorage` / `sessionStorage`:** **Not used** (all game scores, badges, and selected age stages live solely in ephemeral React memory and clear on reload).
- **Behavioral analytics & targeted ads:** **None present.**
- **Outbound links:** Links to `https://www.youtube.com/results?...` open YouTube in a new tab with `rel="noopener noreferrer"` and are labeled as external links. Note that once a child leaves Clidemy for YouTube, YouTube's own cookies and recommendations apply unless watched on a supervised device or embedded via `youtube-nocookie.com` with parental controls.

### Potential Legal & Compliance Considerations (For Qualified Legal Review)
Because Clidemy serves children aged 3–8 globally, introducing **any** future forms (e.g., parent contact form, newsletter signup), accounts, analytics, or user progress saving triggers obligations under laws such as:
- **COPPA (United States):** Verifiable parental consent, clear direct privacy notice, data minimization, and prohibition on behavioral advertising to children under 13.
- **GDPR / UK GDPR (EU & UK):** Parental consent requirements for children under the applicable digital age of consent (13–16 depending on member state), plain-language privacy notices, and strict data-protection-by-design.
- **Digital Personal Data Protection Act, 2023 (India):** Verifiable parental/guardian consent before processing personal data of children under 18, and prohibition on tracking, behavioral monitoring, or targeted advertising directed at children.

**Recommendation:** Obtain qualified legal counsel before adding any parent contact form, newsletter, analytics tool, or student account feature.

---

## I. Final Security Checklist

| Requirement | Status | Notes |
|---|---|---|
| Complete technology & attack-surface inventory | ✅ Done | Documented in Inventory section |
| Secret & Git history scan (`API_KEY`, `SECRET`, `.env`) | ✅ Done | 0 secrets found; `.gitignore` hardened |
| `npm audit` vulnerability scan | ✅ Done | 0 vulnerabilities across 185 packages |
| OWASP Top 10 2025 static review (XSS, Injection, CSRF, Redirects, Config) | ✅ Done | 0 DOM injection sinks; URL allowlist added |
| External links `rel="noopener noreferrer"` + HTTPS validation | ✅ Done | Verified on all outbound links + unit tested |
| Production source maps disabled (`sourcemap: false`) | ✅ Done | Verified no `.map` files in `dist/assets/` |
| HTTP Security Headers (`vercel.json` + CSP Report-Only) | ✅ Done | Created `vercel.json` (verify live headers on Vercel) |
| Children's Privacy Promise & permissions lockdown | ✅ Done | Added `#privacy` card & strict `Permissions-Policy` |
| Production build (`npm run build`) after hardening | ✅ Done | Built cleanly in `5.37s` |
| Promote CSP Report-Only to Enforcing on Vercel | ⏳ Manual | Test staging preview first, then switch header key |
| Enable GitHub branch protection & Dependabot | ⏳ Manual | Configure in GitHub repository settings |
| Legal review prior to any future forms/analytics | ⏳ Manual | Required before collecting any personal data |
