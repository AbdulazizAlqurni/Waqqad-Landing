# Engineering contract

Stack: Vite 5 · React 18 · TypeScript · Tailwind 3 (brand tokens in `tailwind.config.ts`, `src/index.css`) ·
framer-motion 12. **No new dependencies.** Node 22, npm.

## Files and ownership

```
src/lib/chapters.ts            CHAPTERS registry (ids, labels, nav labels, tone)  — shared, do not edit
src/lib/contact.ts             contact constants, productUrl()                    — shared
src/lib/format.ts              arabicDigits()                                     — shared
src/lib/motion.ts              EASE_WQ, beat(), clamp01(), useReduced()           — shared
src/data/systems.ts            the six systems (+ coming soon)                    — shared (read only)
src/data/clients.ts            the twelve clients                                 — shared (read only)
src/data/services.ts           services + tech providers                          — shared (read only)
src/components/story/Chapter.tsx        <Chapter id labelledBy> section wrapper   — shared
src/components/story/Pinned.tsx         pinned, scroll-scrubbed scene primitive   — shared
src/components/story/ChapterHeader.tsx  eyebrow / title / lead                    — shared
src/components/brand/{WqIcon,Reveal,SparkCta,LiveLogo}.tsx                        — shared
src/brand/*                    approved logo strings + motion kit (never edit)
src/components/story/<Name>Chapter.tsx  ONE file per chapter: yours
src/components/shell/*         Navigation, ChapterRail, ScrollCue, SiteFooter: the Shell agent's
src/pages/Home.tsx             composition — integrator only
```

Rules:
- Edit **only your own files**. Need a change to a shared file? Make the smallest local workaround (e.g. a chapter-scoped
  CSS class inside your component via a `<style>`-free approach: Tailwind arbitrary values or a sibling `.css` file you
  import from your chapter) and list the shared change you'd want in your final report.
- Chapter-specific CSS: create `src/components/story/<Name>Chapter.css` next to your component and `import './<Name>Chapter.css'`.
  Prefix classes with the chapter id (e.g. `.ch-challenge-card`).
- Keep each chapter file under ~450 lines; split helpers into `src/components/story/<name>/` if needed.

## Primitives

```tsx
<Chapter id="challenge" labelledBy="challenge-title" className="bg-white">…</Chapter>

<Pinned screens={3} className="bg-mist">
  {(progress) => {
    // progress: MotionValue<number> 0→1 while pinned; a constant 1 under reduced motion.
    const x = useTransform(progress, [0.2, 0.6], ['0%', '-50%']);   // scrub with useTransform
    const b2 = useTransform(progress, (v) => beat(v, 0.33, 0.66));  // normalised beat 0→1
    return <motion.div style={{ x }} />;
  }}
</Pinned>
```
Inside `Pinned` the sticky frame is `100svh` tall and `overflow-hidden`; leave `var(--header-h)` of space at the top
(e.g. `pt-[calc(var(--header-h)+24px)]`) because the header is fixed above it.

For triggered reveals use `<Reveal>` (rise-in once, respects reduced motion) or `whileInView` with `viewport={{ once: true }}`.

For step-driven "scrolly" sections (text scrolls, scene sticks) prefer a normal flow layout: a sticky scene
(`lg:sticky lg:top-[calc(var(--header-h)+32px)]`) beside a column of step blocks, each step observed with
`useInView` to set the active scene. On phones put the scene above the steps (not sticky) or make it compact-sticky.

Ignite/settle the spark: inline `SYMBOL_LIGHT` / `SYMBOL_DARK` (from `@/brand/logos`) with `dangerouslySetInnerHTML`,
grab `svg.wq`, then `window.WaqqadSymbol?.ignite(svg)` / `.settle(svg)`. Never while reduced motion is on.

## Conventions

- Headings: one `<h2>` per chapter with the id passed to `Chapter labelledBy`. Steps/cards use `<h3>`.
- Numbers in Arabic copy: `arabicDigits(12)`. Latin digits/emails/URLs: `<span className="wq-num">`.
- Logical CSS only (`start/end`, `ms-`, `ps-`, `inset-inline-start`, `origin-right` is OK for RTL draw-from-start).
- Icons: `<WqIcon name="…" size={20} />` from the kit. Never emoji, never lucide.
- Images: `loading="lazy"`, width/height or fixed box to avoid layout shift; product/client PNGs via `import`.
- Colours only via Tailwind tokens: `navy`, `navy-700/500/300/200/100`, `teal`, `teal-50`, `mist`, `white`, `success`.
- Motion: `transition={{ duration: ≤0.5, ease: EASE_WQ }}`; scrubbed values via `useTransform`; never animate layout
  properties in scroll handlers (transform/opacity/clip-path only); `will-change` sparingly.
- Reduced motion: use `useReduced()`; render the final frame without pinning (Pinned handles the frame; you handle content).

## Verify before you report

```bash
npm run typecheck
npx vite build --outDir /tmp/claude-0/dist-<yourchapter>        # unique outDir: others build concurrently
npx vite --host 127.0.0.1 --port <your port> --strictPort &                        # unique port per agent (see your brief)
node scripts/shoot.mjs http://127.0.0.1:<port> <outDir> --chapter=<id> --steps=6         # desktop frames
node scripts/shoot.mjs http://127.0.0.1:<port> <outDir>/m --chapter=<id> --steps=6 --mobile
node scripts/shoot.mjs http://127.0.0.1:<port> <outDir>/r --chapter=<id> --steps=2 --reduced
```
Look at the PNGs (Read tool) and fix what you see. The helper also prints horizontal overflow and console errors;
both must be zero. Kill your dev server when done.
