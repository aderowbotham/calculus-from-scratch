# Calculus From Scratch – Design system

Build every screen to this file. It matches the two approved mockups (lesson step and course home). If something isn't covered here, ask before inventing a style.

## Principles

- Calm study-notebook feel: warm off-white page, white panels, near-black ink, one blue for actions.
- Structure through **panels and shading**, not just headings. Every distinct section sits on its own surface.
- One thing in focus at a time. Generous spacing.
- Colourblind-safe: never rely on hue alone. State always has an icon shape + text. Distinguish surfaces by lightness.
- Everything clickable looks clickable: `cursor: pointer`, a hover state and a visible keyboard focus ring. Non-clickable things never get a pointer.

## Tokens

### Colour

| Token | Hex | Use |
|---|---|---|
| `page` | `#F4F3EE` | Page background |
| `surface` | `#FFFFFF` | Panels, cards, header bar |
| `surface-sunken` | `#F7F6F2` | Sub-group header strips, row hover |
| `border` | `#E2E1DA` | Panel borders, header bottom border |
| `border-soft` | `#ECEBE4` | Dividers between rows |
| `ink` | `#1C1C1A` | Main text, icons, dark panel background |
| `ink-2` | `#45453F` | Secondary headings, nav links |
| `muted` | `#5C5C57` | Supporting text (passes 4.5:1 on `page`) |
| `muted-2` | `#6E6E68` | Row sub-text, locked titles |
| `faint` | `#8A8A84` | Row numbers, locked icon (decorative only) |
| `on-dark` | `#F4F3EE` | Text on `ink` panels |
| `on-dark-muted` | `#C9C8C1` | Secondary text on `ink` panels |
| `action` | `#1F4FBF` | Primary buttons, links, action labels |
| `action-hover` | `#163A8F` | Hover for the above |
| `highlight` | `#C8102E` | Key part of an equation. Always paired with an underline |

### Type

- Headings and maths: **Source Serif 4** (600 for headings). Fallback Georgia, serif.
- UI and body: **Inter** (400 / 500 / 600). Fallback system-ui, sans-serif.
- Maths rendered by KaTeX.

| Role | Font | Size / line-height | Weight |
|---|---|---|---|
| App title (header) | Serif | 26px | 600, letter-spacing -0.01em |
| Page / block title | Serif | 36px / 1.2 | 600 |
| Panel title (milestone, continue panel) | Serif | 22–28px / 1.2 | 600 |
| Step title | Serif | 28px / 1.25 | 600 |
| Body | Inter | 18px / 1.6 (lesson), 16px / 1.5 (lists) | 400 |
| Overline label | Inter | 13px, uppercase, letter-spacing 0.06–0.08em | 600 |
| Small / meta | Inter | 13–15px | 400–500 |

### Spacing, radius, elevation

- Content column: `max-width: 800px`, centred, 24px side padding. Header inner content uses the same column so edges line up.
- Vertical rhythm between major sections: 28–32px.
- Radius: panels 16px, cards 14px, buttons 10px, pills 999px, small badges 10px.
- Elevation: borders do most of the work. Lesson step card only: `0 1px 2px rgba(28,28,26,.04), 0 8px 24px rgba(28,28,26,.05)`.
- Minimum hit target 44px tall.

## Components

### Header bar
White (`surface`), bottom border `border`. Left: app title. Right: nav links (Course, Quick check, Settings), 15px Inter 500, `ink-2`. Current section: `ink` text with a 2px `ink` underline.

### Continue panel (top of course home)
`ink` background, `on-dark` text, radius 16px, padding 28px 32px. Overline "Continue where you left off" (`on-dark-muted`), block title (serif 28px), meta line "Milestone · Group · Step N of M". Right: button with `on-dark` background and `ink` text, "Continue" plus arrow icon.

### Milestone panel
White panel, `border`, radius 16px, overflow hidden. Header is a full-width fold button: number badge (40px square, radius 10px, `ink` background, white serif number), title (serif 22px), a progress bar (160×6px track `border`, fill `ink`, by length) plus "N of M comfortable", chevron on the right (points down when open, right when folded). Folds open and closed; remember the open state.

### Sub-group (inside a milestone)
Full-width fold button on a `surface-sunken` strip with a `border` top line: chevron, overline title (`ink-2`), "N of M" on the right. Folds independently.

### Block row
Full-width button, min-height 52px, padding 10px 20px, `border-soft` top divider, hover background `surface-sunken`, pointer cursor.
Left to right: block number (13px, `faint`, tabular numerals), state icon (18px), title (16px, 500; 600 when it's the current block) over a sub-line (13px, `muted-2`), and an action label on the right (14px 600, `action`): **Review** (comfortable), **Continue** (learning), **Start** (ready).

Locked row: padlock icon (`faint`), title in `muted-2`, sub-line "Do first: <names>" with each name a link to that block, action label "Locked" in `faint`. Not clickable itself: default cursor, no hover background.

### State icons (shape carries the meaning)
- Not started / ready: empty circle outline.
- Learning: circle outline with the right half filled.
- Comfortable: filled circle with a white tick.
- Locked: padlock outline.
Always accompanied by the state in words somewhere in the row or chip.

### Lesson step screen
- Block overline ("Block N of 52 · <state>"), block title (serif 36px).
- Progress strip: one bar per step (28×8px, radius 2px). Done = filled `ink`; current = 2.5px `action` outline; upcoming = 1px `#A8A8A2` outline.
- "So far" trail: each earlier step is a one-line white row (border, radius 8px, min-height 44px): chevron, step number, step title. Clickable to expand in place.
- Current step: white card (radius 14px, padding 32px, shadow above). Overline "Step N" in `action`, step title (serif 28px), body, display equations on their own centred line.
- Info notice (e.g. "Shown in full because you are still learning …"): `#F3F3EE` background, radius 8px, state icon on the left.
- Building block chips: pill, `border`, state icon + **name** + state text + "Take me back" link.
- Video: 16:9, radius 10px, caption below in `muted`.
- Footer of card, separated by a `border-soft` line: **Why?** on the left (outlined button: 1.5px `ink` border, white background, question-mark icon) and **Next step** on the right (filled `action`, white text, arrow icon). Both 48px tall.

### Buttons
- Primary: `action` background, white text, 600, radius 10px, 48px tall, hover `action-hover`.
- Secondary: white background, 1.5px `ink` border, `ink` text, hover `surface-sunken`.
- On dark panels: `on-dark` background, `ink` text.
- All: pointer cursor and a 2px `action` focus ring offset by 2px.

### Modal
Only for the one-time introduction. Native `<dialog>` opened as a modal, centred, max-width 560px (24px clear of each screen edge). White (`surface`) panel, `border`, radius 16px, padding 32px, the lesson step card shadow. Backdrop `ink` at 50% opacity. Serif 28px title, 16px / 1.5 body. Footer separated by a `border-soft` line with a primary button on the right. Dismissed only by its button: Escape and backdrop clicks do nothing.

### Links
`action`, underline on hover. Never used for things that aren't navigation or actions.

## Course structure (milestones and sub-groups)

**1. Foundations to the first derivative**
- Algebra toolkit: blocks 1–8
- Functions and graphs: blocks 9–14
- Limits and the derivative: blocks 15–20

**2. Differentiation**
- Differentiation rules: blocks 21–24
- Using the derivative: blocks 25–30
- Combining functions: blocks 31–34
- Exponentials, logs and trig: blocks 35–38

**3. Integration**
- Building the integral: blocks 39–41
- Antiderivatives and the Fundamental Theorem: blocks 42–46
- Areas: blocks 47–48
- Techniques and applications: blocks 49–52

On first load, open the milestone and sub-group containing the current block; fold the rest.

## Don'ts

- No emoji, gradient washes or coloured left-border cards.
- No colour-only state.
- No tall cards for list items; use rows.
- No text below 13px.
- No em dashes in any copy.
