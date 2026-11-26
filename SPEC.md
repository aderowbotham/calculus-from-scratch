# Calculus From Scratch – Spec v1

A personal learning web app for understanding and *doing* calculus, built around "building blocks": nothing in a worked solution is treated as obvious until the learner has said they are comfortable with it.

## The learner

- Learns slowly but deeply. Needs to understand *why* each step works, not just accept it.
- Short working memory: multi-step working must never appear all at once.
- Wants to pause at any step, revisit it, and do several of those before moving on.
- Partially colourblind. Strong primary colours are clear, so a key part of an equation highlighted in red is fine. Subtle shade differences are not (e.g. a blue-purple vs a blue-turquoise may both read as blue). Rules:
  - Never rely on telling two similar shades apart.
  - Where two things must be distinguished, use clearly different hues **plus** a shape, pattern or text label.
  - Learner state (not started / learning / comfortable) always has an icon and text, not colour alone.
- Writing style for all content: plain English, short sentences, no em dashes (use spaced en dashes).

## Decisions so far

| Topic | Decision |
|---|---|
| Content model | Pre-written lessons and exercises, plus an AI "Why?" button at every step |
| Starting point | Short adaptive diagnostic starting around GCSE level; drops lower where needed. Any block can be unticked later |
| Exercise checking | Checked automatically first (equivalent forms accepted). If wrong, optional "Show me where I went wrong" uses AI |
| Stack | React + TypeScript + Vite + Tailwind CSS. Frontend only, no backend |
| Hosting | Runs locally; may also be deployed as static files to a password-protected VPS virtual host for personal use |
| Layout | Single centred column (~65–75 characters wide), large body text, generous spacing. Designed for laptop/desktop. iPad and phone support are possible future additions, not required for v1 (the single-column layout should not actively prevent them) |
| API key | Pasted into a Settings screen, stored in localStorage, API called directly from the browser. Fine for local single-user use only – must change before any public release |
| Progress storage | localStorage |
| Videos | Embedded YouTube clips inside the relevant step, with start/end times where useful. Short clips, mostly 3Blue1Brown and Khan Academy. Every video verified before inclusion |
| Name | App title **Calculus From Scratch**. Repo slug `calculus-from-scratch`, private, personal GitHub account (aderowbotham) |
| Look | As the approved design preview: quiet study-notebook style – off-white page, near-black text, serif (Source Serif 4) for maths and headings, Inter for UI, blue for primary buttons, red for key highlights (always with a second cue such as an underline) |
| First milestone | App + diagnostic + building blocks up to a first derivative from first principles |

## Core concepts

### Building block

A single idea, technique or piece of notation (e.g. "f(x) notation", "gradient as rise over run").

- `id`, `title`, `prerequisites: blockId[]`
- A lesson: a sequence of steps
- Exercises
- Learner state: **not started**, **learning**, **comfortable** (shown with distinct icons and text, not colour)

A block is only unlocked when all its prerequisites are "comfortable". The learner can still open a locked block, with a clear note saying which prerequisites are missing.

### Step

The unit of display. Only **one new step** is on screen at a time.

- Previous steps collapse above into a compact trail that can be re-expanded.
- "Next" is pressed by the learner; nothing auto-advances.
- Each step lists the blocks it uses.
- **Collapsing rule:** in worked solutions, a step whose blocks are all "comfortable" may be shown compactly (one line, expandable). If any block it uses isn't comfortable, the step is shown in full and the block is linked.
- Every step has:
  - **Why?** – asks the AI tutor about this exact step
  - Links to each block it uses

### "Take me back"

From any step, the learner can click a block and choose "Take me back to this". The current position is bookmarked, the block's lesson opens, and a persistent "Return to where I was" control brings them back. The block's state can be set back to "learning".

### Exercises

- Answers are typed into a **MathLive** maths field (confirmed): WYSIWYG maths as you type (`^` goes to superscript, right arrow comes back down; `/` builds a fraction). The same field is used for typing working in "Show me where I went wrong".
- Optional helper buttons (x², fraction, √, brackets, etc.). Touch/virtual keyboard support is a future addition.
- **Checking:** numeric equivalence (evaluate the learner's expression and the answer at several random values) so equivalent forms pass. Where the exercise is about form (e.g. "simplify"), also check form.
- Wrong answer: say so plainly, offer "Try again", "Show me where I went wrong" (AI) and "Show worked solution" (one step at a time).
- Several exercises per block, graded gently.

### Diagnostic

- Runs at first launch (and can be re-run).
- Starts around GCSE level. A correct answer ticks that block and its prerequisites; a wrong or "don't know" answer drops down to check the prerequisites.
- Always includes an "I don't know" option, which is treated as normal, not a failure.
- Ends with a summary of what was ticked, all editable.

### AI tutor ("Why?" and "Where did I go wrong?")

- Calls the Claude API from the browser (the TypeScript SDK supports browser use via an explicit opt-in flag).
- Context sent: current block, current step, the steps before it, and the list of blocks the learner is comfortable with.
- Tutor rules (system prompt):
  - Explain using only blocks the learner is comfortable with; if another is needed, name it and suggest "Take me back".
  - Answer one step at a time; end by checking understanding rather than continuing.
  - Never skip "obvious" steps.
  - No em dashes.
- If no API key is set, the buttons explain how to add one in Settings.

## Milestone 1 block map (draft)

Ordered roughly; prerequisites to be finalised during build.

1. Variables and expressions
2. Order of operations
3. Negative numbers
4. Fractions, including dividing by a fraction
5. Powers and indices
6. Expanding brackets, including (a + h)²
7. Rearranging equations
8. Simplifying and cancelling (incl. dividing through by a common factor)
9. Functions and f(x) notation
10. Coordinates and graphs of functions
11. Straight lines: gradient as rise over run
12. Gradient as rate of change (with units, e.g. metres per second)
13. Δ (delta) notation for "change in"
14. Average rate of change between two points on a curve (secant line)
15. Limits: getting as close as we like (intuitive)
16. Limit notation
17. Gradient of a curve at a point: the tangent as the limit of secants
18. The derivative from first principles
19. **Milestone:** derivative of x² from first principles, giving 2x
20. Derivative notation: f′(x) and dy/dx

## Technical notes

- Maths rendering: **KaTeX (confirmed)** – fast, synchronous (no layout jump), small, MIT licence.

Proposed, confirm during build:
- Answer checking: CortexJS Compute Engine (same team as MathLive) to test whether the learner's answer is mathematically equivalent – confirm during build.
- Content stored as versioned files in the repo (one file per block), separate from app code, so new blocks can be added without touching components.
- Progress: a single versioned localStorage key, plus Export/Import progress as JSON (protects against browser data being cleared).
- Runs locally with `npm install` then `npm run dev`.

## Out of scope for v1

- Accounts, public hosting.
- Syncing progress between devices. Progress and the API key are stored per browser, so each device has its own. Export/Import JSON is the manual workaround; automatic sync would need a small backend later.
- Photo upload of handwritten working (possible later addition to "Where did I go wrong?").
- Integration and beyond (next milestones).
