# Portfolio motion review

Reviewed [Novak](https://novak.framer.ai/) in headless Chrome using Playwright on 30 December 2026. The review covered the home page, menu, About, Work, a project detail page, Services and Contact. The portfolio remains a single Vite application.

## Reproduce the review

From the repository root run `npm.cmd ci` if dependencies are missing. Run `npm.cmd run dev -- --host 127.0.0.1 --port 5180` and open the printed URL. For production run `npm.cmd run build` then `npm.cmd run preview`.

1. At 1440 × 900 reload and watch [the hero](hero.jpg). The 92px header stays above the canvas. The 360px name uses Saira Semi Condensed 800 and negative tracking. The four-letter name is widened to fit the measured composition. Hover or keyboard-focus a [fan card](fan.jpg) and open its project.
2. Scroll down 540px in small steps and pause at [the ribbon](exit.jpg). The canvas exits with the section. Its folds animate independently of scroll, with a fine stationary grain layer. The original Canvas 2D implementation draws at most about 31 frames per second and suspends when hidden or offscreen. The angled ribbon repeats the existing tagline. Hover to pause.
3. Continue through Note and reverse slowly. Supporting browsers tie the heading color to viewport progress. Entry transitions use IntersectionObserver. Flick back to the top and compare the [early](return60.jpg), [middle](return200.jpg) and [settled](return900.jpg) samples. The name rises and scales from 95%. Large wheel changes on the reference settled immediately while the name eased into place, so scrolling stays native.
4. Open [Menu](navigation.jpg) partway down. Tab through the numbered links, try a wheel gesture, press Escape and verify focus returns to Menu at the same scroll position. Reopen and choose Work.
5. Scroll through [the stack](pin.jpg) and reverse. At desktop size the cards measure 1120 × 600 with 32px gaps and pin at 120px. On [mobile](mobile-stack.jpg) the target is 90px, lowered numerically when needed to expose the final action. Open Project details to unpin and read the original notes. Close it and use Enter on a preview, Next and Escape. Verify the project hash changes and clears.
6. Continue past [About](about-local.jpg), Proof and the [yellow Build section](build.jpg). Check link hover states and the [framed footer](footer1440.jpg). Back to top should return to zero.
7. Repeat on a [390px screen](mobile.jpg) including the [menu](mobile-menu.jpg) and [360px footer](footer360.jpg). Enable reduced motion and reload. Check static artwork, normal document flow and immediate navigation.

## Verification and limits

The [Chrome measurements](checks.json) include eight widths, card heights in CSS pixels and horizontal overflow. No browser errors were logged. The menu retained scroll position 2013px through open, wheel and Escape. Production build, JavaScript syntax checks and git diff whitespace checks passed. The project defines no lint, type-check or test scripts.

The pre-edit comparison matched normalized original HTML text after excluding the five new disclosure labels, all 62 tracked href, src, alt and content attributes in order, and the JavaScript project catalog. Form submission was not sent externally.

The canvas field, grain, easing and delays are original visual approximations. Dashboard previews retain their aspect ratios and have different framing from portrait photography. The longer introduction, project notes and contact form change the vertical rhythm. The portfolio uses its own signoff and navigation in the footer. Browser verification used Chrome and sampled frames, without a continuous recording or exhaustive verification of all external links, hover states, devices or browsers.
