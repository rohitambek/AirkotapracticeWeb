# Design rules for this project

## Stack
React + TypeScript + Tailwind v4. Animated components come from the React Bits
registry via the shadcn MCP (`@react-bits/<Name>-TS-TW`). Prefer React Bits over
writing animations from scratch.

## Avoid the "AI-generated" look
- NO purple-to-blue gradient hero, NO generic glassmorphism cards, NO emoji icons,
  NO "Unlock your potential" / "Revolutionize" style copy.
- NO centered-everything layouts. Use asymmetric grids, varied section widths,
  and at least one full-bleed section.
- Max 2 fonts: one characterful display font (serif or condensed) + one clean sans.
- Pick ONE strong brand colour + neutrals; accent colour used sparingly.
- Real content only: real screenshots, real numbers, specific copy. Never invent
  testimonials, user counts or ratings.

## Motion
- Every section gets ONE purposeful animation (scroll reveal, text split,
  counter, magnet/hover), not five.
- Hero: one standout React Bits effect (e.g. SplitText / BlurText headline, or
  a subtle background like Dither / Silk / Aurora). Keep it under 60fps budget.
- Respect `prefers-reduced-motion`.
- Mobile first; test at 375px and 1440px.

## Workflow
- Before building, propose 2-3 layout directions in words and wait for my pick.
- After changes, run `npm run build` and fix any errors.
