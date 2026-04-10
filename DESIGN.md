# Design Brief

## Visual Direction
**Healthcare portfolio** — modern, trustworthy, approachable. Professional credibility without corporate sterility. Refined, human-centered aesthetic with subtle depth and warm neutrals.

## Tone & Differentiation
Empathetic, modern professional. Green/teal medical accent signals healing and trust; used sparingly for high-priority CTAs and active states. Warmth through premium serif headlines + clean sans-serif body, avoiding corporate coldness.

## Color Palette

| Semantic      | Light (L C H)           | Dark (L C H)            | Use                           |
|:--------------|:------------------------|:------------------------|:------------------------------|
| Primary       | 0.48 0.18 184           | 0.68 0.22 171           | CTAs, active states, accents  |
| Secondary     | 0.92 0.04 200           | 0.28 0.08 200           | Subtle backgrounds, muted UI  |
| Background    | 0.98 0 0                | 0.12 0.01 0             | Page base                     |
| Card          | 1.0 0 0                 | 0.16 0.01 0             | Section containers            |
| Foreground    | 0.18 0.01 0             | 0.95 0.01 0             | Text, primary content         |
| Border        | 0.92 0.01 0             | 0.28 0.01 0             | Dividers, subtle edges        |
| Muted         | 0.88 0.02 0             | 0.22 0.01 0             | Tertiary text, disabled state |
| Destructive   | 0.55 0.22 25            | 0.65 0.19 22            | Alerts, cancel actions        |

## Typography
**Display**: Fraunces (serif, premium headings, warmth) | **Body**: General Sans (sans-serif, clarity, readability) | **Mono**: Geist Mono (code, technical content)

Type scale: `H1: 2.5rem (Fraunces 600), H2: 1.875rem (Fraunces 500), H3: 1.5rem (Fraunces 500), Body: 1rem (General Sans 400), Small: 0.875rem (General Sans 400)`

## Elevation & Depth
**Light mode**: Soft shadows (`0 2px 8px rgba(0,0,0,0.06)`) on cards; borders on section dividers. **Dark mode**: Layered backgrounds with increased contrast between card (0.16) and background (0.12). Avoid glow effects — maintain refinement.

## Structural Zones

| Zone           | Light Background | Dark Background | Treatment                                         |
|:---------------|:-----------------|:-----------------|:--------------------------------------------------|
| Header/Nav     | Card (1.0 0 0)   | Card (0.16 0.01 0) | Elevated, subtle border-bottom, shadow           |
| Hero Section   | Card (1.0 0 0)   | Card (0.16 0.01 0) | Image overlay, green accent button              |
| Content Block  | Background      | Background      | White/dark base for readability                 |
| Card Section   | Card (1.0 0 0)   | Card (0.16 0.01 0) | Alternating muted backgrounds for rhythm        |
| Footer         | Muted (0.88)     | Card (0.16 0.01 0) | Subtle, border-top, footer text in muted        |

## Spacing & Rhythm
**Density**: Generous spacing for healthcare context (trust, breathing room). Sections separated by 4rem (large), cards by 2rem (medium), content by 1rem (small). Mobile: 1.5rem sections, 1rem cards.

## Component Patterns
- **Buttons**: Primary (teal, rounded-lg, full-width on mobile), Secondary (outlined, muted bg), Tertiary (text-only)
- **Cards**: Section cards have subtle shadows; doctor/health-tip cards include image headers, category badges (muted bg), hover lift effect
- **Forms**: Input fields with border on focus, green underline accent
- **Navigation**: Sticky top nav, mobile hamburger menu

## Motion
**Interactions**: `transition-smooth` class (0.3s cubic-bezier) on buttons, cards, links. Hover: card lifts 2px shadow, text darkens. No bounce/elastic effects — keep professional.

## Constraints
**Mobile-first**: All sections stack vertically on `sm:`, cards scale at `md:` (2-column grid). Preserve healthcare brand colors in light/dark mode. No colored gradients — maintain medical credibility. Hero image critical for visual appeal (healthcare professional, clinic setting, or wellness lifestyle).

## Signature Detail
**Green accent sparingly** — only on primary CTAs ("Book Appointment"), active filter badges, and success states. This restraint signals premium medical authority. Warmth from serif display font elevates the aesthetic above generic tech.

## Chart Palette
Colors for data visualization: teal primary (chart-1), cyan secondary (chart-2), blue accent (chart-3), sage green (chart-4), muted rose (chart-5). All healthcare-appropriate and accessible at AA+ contrast.
