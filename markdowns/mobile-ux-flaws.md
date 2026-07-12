# Mobile and UI/UX Responsive Flaws

After reviewing the current implementation of the portfolio, several UI/UX flaws present themselves on mobile devices or smaller viewports. 

## 1. Missing Navigation on Mobile Screens
- **Location:** `src/app/layout.tsx` (Navbar)
- **Issue:** The navigation links use the Tailwind classes `hidden md:flex`. On screens smaller than the `md` breakpoint (768px), the navigation links completely disappear.
- **UX Impact:** Mobile users have absolutely no way to navigate between the sections of the site using the top bar. There is no fallback hamburger menu or bottom navigation bar implemented.

## 2. Projects Grid Minimum Width Constraints
- **Location:** `src/app/globals.css` (`.projects-grid`)
- **Issue:** The CSS grid uses `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));`.
- **UX Impact:** On narrow mobile devices (e.g., iPhone SE at 320px width), a 300px column combined with standard container paddings/margins will cause horizontal overflow or uncomfortable edge-to-edge squeezing. 
- **Fix:** Update to `minmax(min(100%, 300px), 1fr)`.

## 3. Touch Device Compatibility for Custom Tooltips
- **Location:** `src/sections/Projects.tsx` (Tech Stack Tooltips)
- **Issue:** The tech stack tooltip relies on `onMouseEnter`, `onMouseLeave`, and tracks exact `x`/`y` cursor coordinates via `onMouseMove`. 
- **UX Impact:** Hover states do not translate well to touch devices. Users must tap the card to see the tooltip, which might unintentionally trigger other interactions. Furthermore, when tapped near the screen edge, the dynamically positioned absolute tooltip might render partially off-screen, breaking the viewport.

## 4. Activity Heatmap Horizontal Scrolling and Visibility
- **Location:** `src/components/ActivityGraphs.tsx` (`HeatmapGrid`)
- **Issue:** Displaying a 365-day contribution graph requires significant horizontal space. While the container handles this via `overflow-x: auto`, the global or component-level hiding of scrollbars (via `[scrollbar-width:none]`) removes visual cues.
- **UX Impact:** Mobile users will see the graph abruptly cut off on the right edge. Without a visible scrollbar, many users won't realize they can horizontally swipe to view earlier months, leading to confusing data representation.

## 5. Canvas Drag Interference with Native Scrolling
- **Location:** `src/components/SkillGraph.tsx`
- **Issue:** The interactive force-directed graph is rendered on an HTML `<canvas>` that listens for touch/mouse events for node dragging.
- **UX Impact:** When a mobile user attempts to swipe vertically past the Skills section by touching the canvas, the browser might interpret this as a node-drag event rather than a page-scroll event. This creates a "scroll trap" where the user struggles to scroll down the page.

## 6. Text Wrapping in the Boot Terminal
- **Location:** `src/components/TerminalIntro.tsx`
- **Issue:** The text sizing for the intro terminal uses `text-2xl sm:text-2xl`. 
- **UX Impact:** For narrow devices, a `text-2xl` font size will cause lengthy terminal paths or log strings to wrap aggressively over multiple lines. This breaks the illusion of a clean terminal interface and pushes the "press enter to continue" prompt below the fold.

## 7. Contact Section Text Overflow
- **Location:** `src/sections/Contact.tsx`
- **Issue:** The email address string (`aktionknight@gmail.com`) or the layout structure may clash with the side-by-side flex layout on intermediate breakpoints.
- **UX Impact:** Although `flex-col` on mobile helps, extremely small screens could still see the monospace text overflow its container, causing horizontal scrolling if `break-all` or proper truncation isn't perfectly applied. 
