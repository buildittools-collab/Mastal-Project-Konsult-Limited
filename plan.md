# Mastal Project Konsult Limited — implementation plan

## Scope
Build the requested construction consultancy website and future business-management platform. This first implementation emphasizes a polished, responsive public-facing experience while establishing clear entry points for the staff/CEO portal, construction tools, projects, journal, hiring and contact flows. The projects area intentionally starts empty, as required.

## Design
### Options considered
- Industrial editorial / dark navy + electric blue — 0.07
- Quiet luxury consultancy / ivory + ink + cobalt — 0.06
- Technical blueprint / cool gray + royal blue — 0.05

### Chosen direction: Industrial editorial
- **Design Movement:** Editorial architecture studio meets engineering control room.
- **Core Principles:** confident restraint, visible craft, legibility, and human accountability.
- **Color Philosophy:** near-black navy creates authority; cobalt and sky-blue bring energy from the supplied logo; warm white keeps the page human; silver hairlines echo drawings and steel.
- **Layout Paradigm:** asymmetrical split-screen compositions, oversized type, and a persistent left rail rather than centered card grids.
- **Signature Elements:** blueprint grid lines, numbered section markers, and a cobalt “construction beam” accent.
- **Interaction Philosophy:** controls feel like site instruments: direct, tactile, and labeled; motion reveals sequence rather than decoration.
- **Animation:** slow line-draw reveals, subtle blueprint drift, hover lift on work tiles, and a looping foundation-to-roof fallback animation.
- **Typography System:** Space Grotesk for display and Inter for interface/body copy; uppercase micro-labels with generous tracking.
- **Brand Essence:** a Lagos-based consultancy that turns complex building ambition into accountable, buildable outcomes. Personality: precise, grounded, progressive.
- **Brand Voice:** direct, technical, warm. Example lines: “Every strong project starts with a clear measure.” / “Build with confidence. Account for every decision.”
- **Wordmark & Logo:** use the supplied Mastal Project Konsult logo as the primary mark; pair with a compact MP monogram treatment for the rail.
- **Signature Brand Color:** cobalt blue #2E8BFF.

## Implementation approach
- React + TypeScript + Vite starter already initialized in `/home/ubuntu/mastal`.
- Public homepage is a single responsive experience with hash-linked sections to keep the first release fast and coherent; route manifest includes `/`, `/studio`, `/constructors`, `/process`, `/journal`, `/work`, `/hire`, `/contact`, `/tools`, `/privacy`, `/portal`.
- Use local CSS for the editorial visual system and lucide-react for interface icons.
- Keep project content data-driven and empty by default; no fabricated portfolio items.
- Add an offline-friendly construction fallback panel and client-side construction calculator demo.
- Preserve future server/database expansion points via the existing tRPC scaffold.
