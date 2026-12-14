# Portfolio redesign delivery

Implemented in the existing Vite / HTML / CSS / JavaScript project. No framework migration or new npm dependencies. All original written content, navigation destinations, project data, project images and alt text, social links, contact details, form configuration, and SEO meta tags are preserved.

## Changed and added files

| File | Change |
| --- | --- |
| `index.html` | Header contact links, expanded numbered menu, name composition, existing project images arranged into an interactive fan, local font preload. All original sections retained. |
| `styles.css` | Replaced the previous visual theme with the measured editorial system, responsive layouts, yellow capabilities section, framed closing section, menu, dialogs, forms, and accessible motion. |
| `script.js` | Menu scroll locking, focus containment, Escape dismissal, destination focus, and once-only reveals. Existing project catalog, hash routing, inquiry context, and Forminit submission logic retained. |
| `public/assets/fonts/saira-semi-condensed-400.woff2` | Locally hosted reference font, regular. |
| `public/assets/fonts/saira-semi-condensed-500.woff2` | Medium. |
| `public/assets/fonts/saira-semi-condensed-600.woff2` | Semibold. |
| `public/assets/fonts/saira-semi-condensed-700.woff2` | Bold. |
| `public/assets/fonts/saira-semi-condensed-800.woff2` | Extra bold display weight. |
| `public/assets/fonts/OFL.txt` | Saira SIL Open Font License. |
| `docs/redesign.md` | This delivery and verification guide. |
| `docs/redesign-qa.json` | Browser verification results. |

No changes to package manifests, original project images, README content, or form credentials were needed. Existing unrelated deletions under `.claude/skills` were left alone. The supplied project contains no resume download or personal photograph assets; none were invented.

## Reference inspection and design system

Reference: https://novak.framer.ai/ — inspected in Chrome through the DevTools protocol on 14 December 2026. Desktop, tablet, and mobile screenshots, computed font styles, heading sizes, colors, image compositions, navigation states, and scrolling behavior informed the implementation.

| Token | Value |
| --- | --- |
| Font | Saira Semi Condensed, weights 400–800, locally hosted |
| Main background | `#5A0C14` |
| Main foreground / reversed section background | `#F0DD8D` |
| Raised project surface | `#6A1820` |
| Muted readable copy | `#C6AD72` |
| Main container | 1200px including 40px desktop padding |
| Section heading | 84px / .92 line-height / -.02em tracking desktop; 64px tablet; 46px mobile |
| Small labels | 13px / .1em tracking |
| Header height | 92px desktop, 72px smaller screens |
| Layout breakpoints | 1199px, 809px, small-phone adjustment at 389px |
| Motion easing | `cubic-bezier(.22, 1, .36, 1)` |

CSS animates the masked name entrance, section reveals, menu transitions, fan cards, preview images, and buttons. IntersectionObserver triggers each section once and then stops observing it. Reveal content remains visible by default. Reduced motion disables animations, transitions, and smooth scrolling. The existing GSAP dependency remains installed but is not required for these effects.

## Validation results

- Production build: `npm run build` passes.
- JavaScript syntax: `node --check script.js` passes.
- Patch whitespace: `git diff --check` passes.
- 57 browser assertions pass across the main and final verification runs (see `redesign-qa.json`).
- Widths checked: 1920, 1440, 1280, 1024, 768, 390, 360 pixels.
- Original text, links, image/alt pairs, and SEO metadata compared against the original HTML: preserved.
- No horizontal page overflow or hero text overlap at the requested widths.
- Menu open/close, scroll restoration, Escape, keyboard focus wrapping, destination focus, and touch activation pass.
- All five briefs, next-project navigation, fresh deep links, and project-to-inquiry context pass.
- All original preview images load successfully.
- Form required-field validation, mocked successful delivery, and mocked rate-limit/retry states pass. **No actual inquiry was sent; real server delivery was not tested.**
- Reduced motion and JavaScript-disabled content/navigation verified. The static header is non-sticky when JavaScript is disabled so long navigation cannot cover the page.
- No uncaught browser exceptions during the main browser run.
- This project defines no lint, type-check, or unit-test commands. None are claimed as run.

Vite initially encountered a sandbox-specific Windows `spawn EPERM`; the approved build and development server ran successfully outside that restriction.

## Run locally

Dependencies are already installed in this workspace. From the project directory:

```powershell
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`. The review server started for this task uses `http://127.0.0.1:5174`.

For a production preview:

```powershell
npm run build
npm run preview
```

No manual configuration or deployment changes are required. To install dependencies in a fresh checkout, run `npm ci` first.

## Manual verification

1. Open the site at each of the seven widths above. Check the hero, project fan, every section, contact form, and footer. Confirm the page never scrolls sideways.
2. Open Menu; use Tab and Shift+Tab to cycle through controls. Press Escape and confirm focus returns to Menu. Reopen and choose each section; confirm the menu closes and the destination becomes visible.
3. Hover or focus the fan and project previews. Open each brief, use Previous/Next, close with Escape, and open `/#project/aethera` directly in a new tab.
4. From a brief choose **Discuss similar build**. Confirm the contact form opens with its hidden project context populated. Submit an empty form to inspect validation. Only send a real message if you intend to contact the portfolio owner.
5. Enable the operating system's reduced-motion setting and reload. Confirm content remains visible and motion stops.
6. Disable JavaScript and reload. Confirm static content and navigation remain usable. Restore JavaScript after this check.
7. Run the build, syntax, and whitespace commands above. Check the browser console for errors.

Browser screenshots from the review are in `%TEMP%\portfolio-redesign-qa`. Reference screenshots are outside the application; none are embedded in the portfolio.

## Remaining differences and rationale

- The reference's proprietary animated fabric artwork and model photographs are not copied. The hero uses solid burgundy and the portfolio's five original project screenshots. This is the largest remaining visual difference.
- The longer full name uses a smaller first name above an oversized surname. Existing longer introduction and project descriptions require more height than the reference's short copy.
- Project cards retain every objective, implementation note, direction, result, and stack. They do not use overlapping sticky cards, which could obscure that longer content.
- Existing achievements, education, and contact form use the same typography, dividers, palette, and spacing rather than adding the reference's testimonials, statistics, journal, or services content.
- Motion follows the observed visual character using CSS; it does not reproduce Framer's internal spring values or every scroll-linked effect exactly. Menu overlays retain page geometry rather than pushing the document during opening.
- Button pills are adapted to the existing controls; the reference's separate arrow-circle construction is not identical.
- SEO metadata, including the original browser theme-color, is preserved exactly as requested.
