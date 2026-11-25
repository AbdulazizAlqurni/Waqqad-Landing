# وقّاد · الصفحة الرئيسية — Waqqad landing page

The Waqqad home page as a story read by scrolling: the spark → the challenge → the foundation and the spark →
the method → the systems → trust → services → the invitation. Arabic, RTL, built on the approved Waqqad brand kit.

- `docs/STORY.md` — the narrative, copy, brand rules and quality bar for every chapter.
- `docs/ENGINEERING.md` — the technical contract (stack, primitives, conventions, verification).

## Run

```bash
npm install
npm run dev          # http://127.0.0.1:8080
npm run build        # dist/ (base "/", for waqqad.sa)
npm run typecheck
```

## Verify in a real browser

Playwright is used from the machine's global install (no project dependency).

```bash
npm run dev &
node scripts/shoot.mjs http://127.0.0.1:8080 /tmp/shots --chapter=foundation --steps=8   # frames of one chapter
node scripts/e2e.mjs http://127.0.0.1:8080 /tmp/e2e                                    # full-page checks
```

## Structure

```
src/brand/                approved logo strings + Ignite motion kit + hero component (never edit)
src/components/brand/     LiveLogo, WqIcon, Reveal, SparkCta
src/components/shell/     Navigation, ChapterRail, ScrollCue, SiteFooter
src/components/story/     one component per chapter + Chapter / Pinned / ChapterHeader primitives
src/data/                 systems, clients, services and tech providers
src/lib/                  chapters registry, contact, format, motion helpers
```

## Binary assets

Logos, icons and the CR certificate are binary files copied from the live-site repository. If a checkout is missing
them (a text-only transfer), restore them with:

```bash
./scripts/import-assets.sh ../waqqad-est
```
