# Milestone 2 — Test notes

## What changed
I replaced the starter placeholder About text with an introduction for Harini M, added one featured project card, and updated the CSS for readable desktop and mobile layouts. I also added semantic page landmarks, a skip link, visible keyboard focus, and reduced-motion support.

## Test cases

| Case | Viewport | Expected result | Evidence / status |
|---|---:|---|---|
| Ordinary case | 1440 × 1800 | Header, About section, and project card display in a wide layout; both navigation links target their sections. | Desktop render preview is included. Open in a browser to confirm link behaviour. |
| Narrow-screen case | 390 × 2200 | About content and project card stack vertically; text remains readable without horizontal clipping. | Mobile render preview is included. Also check at 320px width in a browser before final submission. |

## What I learned
Responsive design is not only about reducing font sizes. The layout should also change at smaller widths, with content stacking vertically and flexible widths preventing horizontal overflow.

## Final access check
After upload, open the repository link in a private/incognito browser window to confirm view access. The supplied PNGs are rendered previews; capture fresh browser screenshots from the published page if the mentor specifically requires browser-captured evidence.
