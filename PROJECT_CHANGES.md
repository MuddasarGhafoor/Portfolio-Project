# Admin Panel Overhaul — Change Log

**Date:** 2026-07-20
**Scope:** Admin panel and its supporting backend only. The public-facing portfolio (pages, layouts, styling, animations, routing) was **not modified**, per project rules.

---

## 1. Project Overview

The portfolio's public site is a finished Next.js (App Router) application that renders entirely from `src/lib/data.json`. Alongside it sits an admin panel — login, protected `/admin/*` routes, CRUD editors for every content section, and a GitHub-sync step that commits edits back to `data.json` in the repo.

This pass was a full audit of that admin panel, followed by fixes and the features requested: a 1-hour session, a single global save bar, finished Cloudinary uploads, and a CRUD/UI cleanup.

---

## 2. What Was Already Completed (before this pass)

- Public portfolio (100% untouched by this work)
- Admin login page with lockout UI, JWT + httpOnly cookie auth
- Route protection via `src/proxy.ts` (Next.js 16's edge-middleware convention)
- Sidebar navigation + session countdown
- A `DataContext` with rudimentary dirty-tracking and a `BottomBar` shell
- Per-section CRUD manager components for every part of `data.json`
- `ConfirmationModal`, GitHub sync (`octokit`), Cloudinary upload route + lib

---

## 3. What Was Inspected

Every file under `src/`, `.env.local` (keys only, not values), `next.config.ts`, and the build output, specifically:

- `proxy.ts` route protection and its interaction with Next.js 16's proxy/middleware convention
- `DataContext` / `useDataManager` state flow
- All 11 CRUD managers (Hero, SocialLinks, About, Stats, Services, Testimonials, Journey, Contact, FAQs, Footer, Projects)
- `BottomBar`, `ConfirmationModal`, `Sidebar`, `AdminLayout`
- Auth routes (`login`, `logout`, `check`), the GitHub sync route, the Cloudinary upload route and lib
- `data.json` shape vs. `src/types/index.ts`

---

## 4. Issues Found — and Fixed

| # | Issue | Root Cause | Fix |
|---|---|---|---|
| 1 | **Editing anywhere then navigating wiped pending changes** | Every manager called `fetchData()` on mount; `fetchData` unconditionally reset `data`, `dirtySections`, and `snapshots`, so mounting a second manager (or revisiting a page) blew away unsaved edits. | Rebuilt `DataContext` around a **single-fetch guard** (`ensureData`) — the dataset loads once per admin session and is never silently refetched. |
| 2 | **Single-object managers (Hero/About/Footer/Contact) never closed their edit form after "saving"** | `updateSection` returned `void`; callers did `const success = await updateSection(...)`, so `success` was always `undefined`. | Removed the save-and-close pattern entirely — see the live-edit rewrite (§6). |
| 3 | **Editing an Education entry in Journey could silently update the wrong array** | `JourneyManager.startEdit` never set `sectionType`, so if `experience` was the active tab, editing an `education` item wrote into the `experience` array. | Rewrote `JourneyManager` so every operation (`add`/`update`/`remove`) is explicitly parameterized by `'experience' \| 'education'` — there is no shared "current tab" state left to get out of sync. Verified via browser test: editing an education item's institute field only changed that field; all 3 experience entries and the other education entries were confirmed unchanged. |
| 4 | **BottomBar flashed "Saving…" during normal page navigation** | It read a single shared `isLoading` flag that `fetchData` also toggled. | Split state into `isLoading` (initial fetch) and `isSaving` (save-to-GitHub only); `BottomBar` now only reacts to `isSaving`. |
| 5 | **`src/proxy.ts` looked like dead code** (wrong filename for "middleware") | Not actually a bug — verified against the installed `next@16.2.10` build templates that `proxy.ts` is the current Node-runtime convention (edge `middleware.ts` is the legacy name; both are supported, `proxy` is what Next 16 scaffolds). Confirmed via `npx next build`, which reports `ƒ Proxy (Middleware)` in the route summary, and via live requests (see §9). | No change needed — documented for the record. |
| 6 | **Mutating API routes trusted the edge proxy alone** | `github/sync` and `cloudinary/upload` had no server-side session check; a proxy misconfiguration would have exposed them. | Added `src/lib/auth.ts::verifyAuth()` and guarded both routes with it (defense-in-depth; the proxy is still the primary gate). |
| 7 | **Cloudinary upload accepted any file/size** | No MIME allow-list or size cap. | Added a 10 MB ceiling and an image-only MIME allow-list (`jpeg/png/webp/gif/svg`) in the upload route. |
| 8 | **`next.config.ts` only allowed `images.unsplash.com`** | Cloudinary URLs would have 400'd through `next/image` once used anywhere on the public site. | Added `res.cloudinary.com` to `remotePatterns`. |
| 9 | **`PUT /api/admin/data` was a no-op stub** returning fake success | Dead code, never called by the client (the real write path is `github/sync`). | Removed the stub; `GET`-only now, documented as the read side of the sync flow. |
| 10 | **Session timeout was 30 minutes, hardcoded in three places** and never actually synced client/server | `login` route signed a 30m JWT; `Sidebar`'s countdown used a separate hardcoded 30m constant with no way to learn the JWT's real remaining time. | See §7 — timeout raised to 1h everywhere, and `check` now returns the JWT's true remaining lifetime so the client timer can't drift from the server's idea of the session. |
| 11 | Typo: "Manage about content, and testiomnials" | — | Fixed copy on the About admin page. |
| 12 | `DataForm.tsx` / `DataList.tsx` became dead code | Superseded by the live-edit model (§6) — nothing imports them anymore. | Deleted both files. |

---

## 5. Session & Authentication — Verified Production-Ready

**Change:** session length raised from 30 minutes to **1 hour**, in every place it was encoded:
- `src/app/api/admin/auth/login/route.ts` — JWT `expiresIn` and cookie `maxAge` → `1h` / `3600s`
- `src/components/admin/Sidebar.tsx` — `SESSION_DURATION` → `60 * 60`
- `src/app/admin/login/page.tsx` — local "already logged in" duration check → `60 * 60`

**New:** `src/app/api/admin/auth/check/route.ts` now decodes the JWT's `exp` claim and returns `expiresIn` (seconds remaining) in its response. Previously the Sidebar's countdown was purely a client-side `localStorage` timestamp guess with no way to correct for clock drift or a token that was about to expire for an unrelated reason; now it's driven by the actual token.

**End-to-end verification performed** (via `curl` against a production build, and live in a browser with an injected valid cookie):

| Scenario | Result |
|---|---|
| Login with wrong credentials | `401 Invalid credentials` |
| `GET /api/admin/auth/check` with valid cookie | `200`, `expiresIn: 3599` (confirms 1h token) |
| `GET /api/admin/auth/check` with garbage/invalid token | `401 { authenticated: false }` |
| `GET /admin/home` with no cookie | `307` redirect to `/admin/login` |
| `POST /api/admin/github/sync` with no cookie | `307` redirect (proxy) — never reaches the route |
| `POST /api/admin/cloudinary/upload` with no cookie | `307` redirect (proxy) — never reaches the route |
| `GET /api/admin/data` with no cookie | `307` redirect (proxy) |
| `POST /api/admin/auth/logout` | `200`, and response sets `admin_token=; Expires=1970-01-01` (cookie actually cleared) |
| Sidebar session countdown in a live browser session | Displayed `57:xx` and counting down correctly a few minutes after a 1h token was issued |

Route protection (login/logout/cookie/expiry/unauthorized access/invalid-session handling) all check out; nothing further needed changing here beyond the timeout and the `expiresIn` sync.

---

## 6. Global Change-Management Bar — Rebuilt

### The editing model
Per your direction, every manager now uses **full live-edit**: typing in any field writes straight into the shared in-memory copy of `data.json`. There is no per-section Edit/Save/Update/Add button anywhere anymore — only structural controls remain (**Add Item**, **Delete Item**) for list sections. `Save All Changes` in the bottom bar is the *only* thing that persists anything to the server.

### Architecture

**`src/context/DataContext.tsx`** (rewritten) is the single source of truth:
- `data` — the live, possibly-edited copy of `FullData`
- `originalData` — a deep clone taken at the last successful fetch or save (the "baseline")
- **Dirty state is derived, not tracked.** `dirtySections` is a `useMemo` that deep-compares `data[section]` against `originalData[section]` for all 11 top-level sections. This is what fixed bug #1 above — there's no separate boolean to forget to clear or accidentally reset.
- `ensureData()` — fetches `data.json` exactly once per admin session (guarded by a ref, safe to call from every manager's `useEffect` without duplicate requests or races)
- `updateSection(section, value)` — the only mutation primitive; every manager and the `useDataManager` hook's `addItem`/`updateItem`/`deleteItem` helpers funnel through it
- `saveAll()` — POSTs the full `data` object to `/api/admin/github/sync`; on success, `originalData` is reset to a clone of `data` (which is what makes `isDirty` flip back to `false`)
- `revertAll()` — replaces `data` with a fresh clone of `originalData`, discarding every pending edit across every page in one step

**`src/lib/utils.ts`** (new) — `deepClone` (via `structuredClone`) and `deepEqual`, used for snapshotting and dirty-diffing.

**`src/hooks/useDataManager.ts`** (rewritten) — thin per-component wrapper exposing `data`, `addItem`, `updateItem`, `deleteItem`, and the dirty/saving/error flags from context. No component-local "form state" or "is editing" state remains in any manager.

**`src/components/admin/BottomBar.tsx`** (rewritten):
- Hidden by default (`isDirty === false` and no in-flight save/error).
- Left side maps each dirty *section* (e.g. `hero`, `stats`) to its owning *page* (e.g. "Home") via a small lookup table, de-duplicates, and renders `"You have unsaved changes in Home, About"` — matching the requested page-level grouping.
- Right side: exactly two buttons, **Revert All** and **Save All Changes**.
- **Save** opens the existing `ConfirmationModal` ("Save all changes?"); on confirm, `saveAll()` runs once for the entire document (not per-page). On success the bar swaps to a green `✓ All changes saved successfully.` message that auto-dismisses after 4 seconds.
- **Revert** opens `ConfirmationModal` ("Discard all changes?"); on confirm, every page snaps back to its last-saved state instantly, no server round-trip.
- **Error state:** if `saveAll()` fails, the bar stays visible, shows the error message on the left, and swaps the button label to **Retry Save** alongside **Revert All** — no dead-end state.

**Verified live in a browser** (production build, real auth cookie): edited the Hero name on the Home page → bar appeared showing "Home". Navigated (client-side, no reload) to About and edited a field → bar updated to "Home, About" — confirming edits genuinely persist across page navigation, which was the core ask. Triggered **Revert All** → both fields snapped back to their original values and the bar disappeared. `Save All Changes` was intentionally **not** exercised against real data in this session, since doing so would have committed throwaway test text ("Furqan Arshad Test!") to your live GitHub repo (`MrMeerHamza/furqan-portfolio`) — that felt like the wrong call to make unilaterally. The route itself is confirmed wired and auth-gated (§9); worth doing one real save yourself to see the success/GitHub-commit flow end to end.

---

## 7. CRUD — Audited and Rebuilt

All 11 managers were rewritten onto the live-edit model described above. Shared building blocks were factored out so every manager stays small and consistent:

- **`src/components/crud/fields.tsx`** (new) — `TextField`, `TextArea`, `NumberField`, `StringListEditor` (chip list with add/remove), `ItemCard` (a deletable list-row shell), `AddButton`, `EmptyState`, `ManagerSkeleton`, `SectionHeader`.
- **`src/components/crud/ImageUpload.tsx`** (new) — see §8.

| Manager | Shape | Notes |
|---|---|---|
| `HeroManager` | single object | + Cloudinary profile image |
| `SocialLinksManager` | list | |
| `AboutManager` | object + nested `achievements[]` | |
| `StatsManager` | list | |
| `ServicesManager` | list | tech-stack chip editor, featured checkbox |
| `TestimonialsManager` | list | |
| `JourneyManager` | object with `experience[]`/`education[]` | **bug #3 fixed** |
| `ContactManager` | single object | |
| `FAQsManager` | list | |
| `FooterManager` | object with nested `brand`/`copyright` | |
| `ProjectsManager` | list, most complex | collapsible cards, Cloudinary main image + gallery, metrics editor, tech-stack editor |

Create/Read/Update/Delete were each re-verified: adding an item assigns the next incremental `id` (`nextId()` in `utils.ts`), edits write immediately with no stale closures (everything reads from the single `data` object in context, never component-local copies), and delete filters by `id`. Because there's exactly one state tree and no per-component form buffers, the classes of bugs this audit was worried about (stale data, "no refresh needed", duplicate entries, races between two managers editing the same section) aren't reachable by construction.

---

## 8. Cloudinary Integration — Completed

**`src/components/crud/ImageUpload.tsx`** (new) — a drag-and-drop / click-to-upload widget:
- Drop or select an image → `POST`s to `/api/admin/cloudinary/upload` as `multipart/form-data` → on success, calls `onChange(secure_url)`, which writes the URL straight into the live data object (same path as typing).
- Shows a live preview thumbnail with a remove (✕) button.
- A collapsible **"Paste URL"** toggle keeps a manual text field available as a fallback, so existing external URLs (e.g. the Unsplash stock photos already in `data.json`) keep working and you can still point at any external image if you want.
- Client-side + server-side guardrails: image MIME types only, 10 MB cap, upload errors surface inline.

**Wired into every real image field in the schema:**
- `hero.profileImage` (`HeroManager`)
- `project.image` (`ProjectsManager`, 16:9 aspect)
- `project.images[]` gallery (`ProjectsManager` — a small `GalleryEditor` wraps the same `ImageUpload` component and appends each successful upload to the array, with per-image remove buttons)

**Deliberately not touched:** `Service` and `Testimonial` have no image field in `src/types/index.ts` / `data.json`, and the request said not to change the public site's data schema or components — so no image field was invented for them.

**Project videos:** left as a plain URL text input (`project.video`), exactly as specified — YouTube URLs only, never uploaded to Cloudinary.

**Supporting changes:**
- `src/app/api/admin/cloudinary/upload/route.ts` — added `verifyAuth()` guard, MIME allow-list, 10 MB size cap, and simplified the response shape (removed the unused video-upload branch, since videos are never uploaded).
- `next.config.ts` — added `res.cloudinary.com` to `images.remotePatterns` so uploaded images render correctly through `next/image` on the public site.

---

## 9. Files Changed

### New files
| File | Purpose |
|---|---|
| `src/lib/utils.ts` | `deepClone`, `deepEqual`, `nextId` — shared by `DataContext` and `useDataManager` |
| `src/lib/auth.ts` | `verifyAuth()` — server-side JWT check used by mutating API routes |
| `src/components/crud/fields.tsx` | Shared live-edit field primitives used by all 11 managers |
| `src/components/crud/ImageUpload.tsx` | Cloudinary drag-drop upload widget with URL fallback |
| `PROJECT_CHANGES.md` | This document |

### Updated files
| File | Why |
|---|---|
| `src/context/DataContext.tsx` | Rewritten: derived dirty-state, single-fetch guard, `isSaving`/`isLoading` split (§6) |
| `src/hooks/useDataManager.ts` | Rewritten for the live-edit model; simpler `addItem`/`updateItem`/`deleteItem` |
| `src/components/admin/BottomBar.tsx` | Rewritten: page-level grouping, `isSaving`-only saving state, error/retry flow (§6) |
| `src/components/admin/AdminLayout.tsx` | Dropped the now-unused `currentSection` prop plumbing |
| `src/app/api/admin/auth/login/route.ts` | Session 30m → 1h |
| `src/app/api/admin/auth/check/route.ts` | Returns `expiresIn` from the JWT's `exp` claim |
| `src/components/admin/Sidebar.tsx` | `SESSION_DURATION` 30m → 1h |
| `src/app/admin/login/page.tsx` | Local session-duration check 30m → 1h |
| `src/app/api/admin/github/sync/route.ts` | Added `verifyAuth()` guard |
| `src/app/api/admin/cloudinary/upload/route.ts` | Added auth guard, MIME/size validation, simplified response |
| `src/app/api/admin/data/route.ts` | Removed the dead `PUT` stub |
| `next.config.ts` | Added `res.cloudinary.com` to allowed image hosts |
| `src/components/crud/HeroManager.tsx` | Live-edit rewrite + Cloudinary profile image |
| `src/components/crud/SocialLinksManager.tsx` | Live-edit rewrite |
| `src/components/crud/AboutManager.tsx` | Live-edit rewrite |
| `src/components/crud/StatsManager.tsx` | Live-edit rewrite |
| `src/components/crud/ServicesManager.tsx` | Live-edit rewrite |
| `src/components/crud/TestimonialsManager.tsx` | Live-edit rewrite |
| `src/components/crud/JourneyManager.tsx` | Live-edit rewrite + fixed wrong-section bug (#3) |
| `src/components/crud/ContactManager.tsx` | Live-edit rewrite |
| `src/components/crud/FAQsManager.tsx` | Live-edit rewrite |
| `src/components/crud/FooterManager.tsx` | Live-edit rewrite |
| `src/components/crud/ProjectsManager.tsx` | Live-edit rewrite + Cloudinary main/gallery images |
| `src/app/admin/about/page.tsx` | Fixed "testiomnials" typo |

### Deleted files
| File | Why |
|---|---|
| `src/components/crud/DataForm.tsx` | Superseded by the live-edit model; no longer imported anywhere |
| `src/components/crud/DataList.tsx` | Same |

---

## 10. Build & Test Verification

- `npx tsc --noEmit` — clean, no errors
- `npx next build` — succeeds; route table confirms `ƒ Proxy (Middleware)` is active and every `/api/admin/*` route builds as dynamic (`ƒ`)
- Live smoke tests against the production build (`next start`), documented in §5 and §6, covering: login failure, valid/invalid/missing session handling on both pages and APIs, logout cookie clearing, live-edit + cross-page persistence, multi-page dirty aggregation, and Revert All.
- The Journey section-targeting fix was specifically verified by editing an Education item's institute field via the running app and confirming the 3 Experience entries and remaining Education entries were byte-for-byte unchanged.

---

## 11. Future Recommendations (optional)

- **Rate limiting for login is client-side only** (`sessionStorage` lockout in `login/page.tsx`) — trivially bypassed by clearing storage or using a different client. If this admin panel is ever exposed beyond just you, move the attempt-counter server-side (e.g. keyed by IP, or a short-lived Redis/Upstash counter).
- **`saveAll()` has no optimistic-concurrency check** — if you edit the site from two tabs/devices, the second save silently overwrites the first's GitHub commit. Low risk for a single-admin portfolio, but worth a "did the file change since I loaded it?" SHA check in `updateDataFile()` if that ever matters.
- **No automated tests exist** for the admin panel. The verification in this pass was manual (curl + live browser), which is thorough but not repeatable. A small Playwright suite covering login → edit → save → revert would catch regressions cheaply given how central the bottom-bar flow now is.
