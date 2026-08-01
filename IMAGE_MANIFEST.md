# Image Asset Manifest & Shot List

No real photography was available to this build, so every image slot in the
site is a labeled placeholder (a dashed-border box with a caption describing
what belongs there) rather than a stock photo or hotlinked image. This
document is the shot list to replace them.

## Where placeholders currently live

Search the codebase for `PHOTO —` or `MAP GRAPHIC —` to find every slot.
Notable ones:

- Homepage hero — no image slot currently (text-forward hero on a solid
  gradient background); add a hero image/video here once available by
  editing `components/Hero.tsx`
- Each service detail page — no image slot yet; add a representative photo
  per service if available
- Each destination detail page — add a hero image per destination
- Case study cards — `app/case-studies/page.tsx` shows an empty state
  instead of placeholder photos, since there are no case studies yet
- `/why-morocco` — no imagery yet; a strong candidate for a full-width
  photo band once assets exist

## Recommended shot list

### Destinations (one hero + 2–3 supporting images each)
- Marrakech: medina rooftop view, a riad courtyard, Jemaa el-Fnaa at dusk
- Casablanca: skyline/business district, a convention hotel exterior
- Rabat: Kasbah of the Udayas, a formal meeting room
- Fez: tannery view (from a respectful vantage point), medina lanes, an artisan at work
- Tangier: coastal view, medina street
- Essaouira: ramparts and harbor, medina street
- Agadir: beachfront, resort pool/venue
- Atlas Mountains: village terrain, hiking trail, a team-building activity in progress
- Agafay Desert: sunset/dinner setup, camp exterior at dusk
- Sahara Desert: dunes, camel trek, camp under stars

### Venues & production
- A gala dinner setup (staging, lighting, tables)
- A conference general session in progress
- A registration/check-in desk
- AV/production crew at work
- A private meeting room with screens/whiteboards in use

### People & service moments
- Airport meet-and-greet
- A guide leading a small group
- Transportation — a private vehicle/driver
- Dining — a chef's table or group meal
- A wellness/team-building activity (avoid staged stock-photo energy)

### Team & company
- Team members at work (once bios are confirmed — see `CONTENT_REQUIRED.md`)
- Office or a recognizable Morocco Events branded moment, if any exists

### Accessibility & inclusivity
- Include images that reflect a range of group types and abilities across
  the shot list above — the spec explicitly asks the site to avoid generic
  stock-business imagery and stereotypical visuals. Real photography from
  actual programs is always preferable to any stock library for this
  reason.

## Technical requirements once real images exist

- Add the real image CDN/hostname to `images.remotePatterns` in
  `next.config.mjs` (currently empty — Next's `<Image>` component will
  reject any external host not listed there)
- Use Next.js's `<Image>` component (not a raw `<img>`) for automatic
  optimization, responsive sizing, and lazy loading below the fold
- Write descriptive, specific alt text per image (not "Morocco photo") —
  e.g. "Private dinner setup under string lights in the Agafay desert"
- Keep a consistent aspect ratio per placement (e.g. 4:5 for destination
  cards, 16:9 for hero bands) so the grid doesn't jump around as real
  images replace placeholders
